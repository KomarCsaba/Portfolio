import type { Project } from "@/types/content";

/**
 * LogScope – forrás: https://github.com/KomarCsaba/LogScope (README, bench/, t/).
 * A terminálkimenet a mintanaplón ténylegesen lefuttatott program kimenete.
 * A teljesítményadatok a README-ben dokumentált mérésből származnak.
 */
const terminalOutput = `LogScope 1.0

Lines read             9
Malformed lines        1
Filtered lines         0
Total requests         8
Unique IPs             3
Transferred bytes      3148
Client errors (4xx)    3
Server errors (5xx)    2
Processing duration    0.206 s

Top requested URLs
         3  /login
         2  /checkout
         1  /
         1  /favicon.ico
         1  /products

Most active IPs
         3  192.0.2.10
         3  198.51.100.8
         2  2001:db8::7

URLs returning 5xx
         2  /checkout

Requests by hour (UTC)
         7  00:00
         1  23:00

IPs above 1000 requests
  (none)

IPs with at least 3 responses of 401/403
         3  198.51.100.8

IPs with at least 3 requests in 10s (peak count)
         3  198.51.100.8`;

const logscope: Project = {
  id: "logscope",
  slug: "logscope",
  title: "LogScope",
  shortDescription: {
    hu: "Perlben írt parancssori eszköz Apache- és Nginx-hozzáférési naplók elemzésére, SQLite-alapú aggregációval és élő naplókövetéssel.",
    en: "A Perl command-line tool for analysing Apache and Nginx access logs, with SQLite-backed aggregation and live log following.",
  },
  description: {
    hu: "A LogScope Combined Log Format sorokat olvas, és megmutatja, mely címeket kérik a legtöbbször, mely végpontokon keletkezik szerverhiba, és mely IP-címekről érkezik rövid idő alatt sok kérés. Minden jelzés mellett ott a megfigyelt kérések száma, így a jelentés kiindulópont a vizsgálathoz, nem ítélet. Ugyanaz a jelentés szövegként, JSON-ként és CSV-ként is előállítható.",
    en: "LogScope reads Combined Log Format entries and shows which targets are requested most, which endpoints produce server errors, and which IPs send many requests in a short time. Every alert reports its observed count, so the report is a starting point for investigation rather than a verdict. The same report can be rendered as text, JSON or CSV.",
  },
  category: ["cli", "data-processing"],
  technologies: ["perl", "sqlite", "dbi", "sql", "test2", "github-actions"],
  status: "completed",
  featured: true,
  order: 2,
  contributors: [
    {
      developerId: "csaba",
      role: { hu: "Fejlesztő", en: "Developer" },
    },
  ],
  githubUrl: "https://github.com/KomarCsaba/LogScope",
  screenshots: [],
  terminalSample: {
    command: "perl bin/logscope --input sample_data/access.log --auth-threshold 3 --burst-threshold 3 --window 10",
    output: terminalOutput,
    caption: {
      hu: "Valódi kimenet a repositoryban található mintanaplón. A 198.51.100.8 címről hat másodpercen belül három elutasított bejelentkezés érkezett; ezt a hitelesítési és a burst-szabály is jelzi.",
      en: "Real output on the sample log included in the repository. 198.51.100.8 made three denied login requests within six seconds; both the auth rule and the burst rule flag it.",
    },
  },
  problem: {
    hu: "Egy szerver hozzáférési naplója gyorsan több százezer sorra nő. A kérdések – mit kérnek a legtöbben, hol keletkezik szerverhiba, ki próbálkozik ismételten belépni – egyszerűek, de egy gyors grep és sort nem kezeli az időzónákat, az IPv6-címek eltérő írásmódját, a hibás sorokat vagy a fájlrotációt.",
    en: "A server's access log quickly grows to hundreds of thousands of lines. The questions – what is requested most, where server errors occur, who keeps trying to log in – are simple, but a quick grep and sort does not handle time zones, different IPv6 spellings, malformed lines or log rotation.",
  },
  solution: {
    hu: "A LogScope soronként, streamelve dolgozza fel a bemenetet. A rögzített méretű összesítőket Perlben tartja, az IP-, cél- és IP-másodperc szintű számlálókat előkészített SQLite-utasításokkal egy ideiglenes adatbázisban vezeti. A csúszóablakos szabályok pontos számokat adnak, a fájlok sorrendjétől függetlenül.",
    en: "LogScope processes input as a stream, line by line. Fixed-size summaries stay in Perl, while per-IP, per-target and per-IP-per-second counters are maintained with prepared SQLite statements in a temporary database. Sliding-window rules return exact counts regardless of file order.",
  },
  architecture: {
    summary: {
      hu: "Minden modulnak egy felelőssége van. A bin/logscope ellenőrzi az argumentumokat és összehangolja a modulokat; a kimenet formátuma csak a Reporter-t érinti.",
      en: "Each module has a single responsibility. bin/logscope validates arguments and coordinates the modules; the output format only affects the Reporter.",
    },
    diagram: {
      nodes: [
        { id: "input", label: "Input", detail: { hu: "Fájlok, stdin, --follow", en: "Files, stdin, --follow" } },
        { id: "parser", label: "Parser.pm", detail: { hu: "Validálás, UTC-idő", en: "Validation, UTC time" } },
        {
          id: "analyzer",
          label: "Analyzer.pm",
          detail: { hu: "SQLite-aggregáció", en: "SQLite aggregation" },
          emphasis: true,
        },
        { id: "security", label: "Security.pm", detail: { hu: "Csúszóablakos szabályok", en: "Sliding-window rules" } },
        { id: "reporter", label: "Reporter.pm", detail: { hu: "Szöveg, JSON, CSV", en: "Text, JSON, CSV" } },
      ],
      edgeLabels: ["stream", null, null, null],
    },
    points: {
      hu: [
        "Parser.pm: a numerikus időzóna-eltolás alapján számolja ki a kérés pillanatát; elfogadja a numerikus IPv4- és IPv6-címeket, és egységesíti az egyenértékű IPv6-írásmódokat.",
        "Security.pm: rendezett másodperc-vödrökön számol pontos gördülő értékeket. A 60 másodperces ablak végénél pontosan 60 másodperccel korábbi esemény már kimarad.",
        "Follower.pm: pufferolja a befejezetlen sorokat, átnevezéses rotációnál kiolvassa a régi fájlt, és a korábban olvasott bájtok ellenőrzésével észleli a csonkolást.",
        "A jelentésfájlok kizárólagos létrehozással készülnek, így meglévő fájlt nem írnak felül; a folyamatjelzés stderr-re megy, hogy a stdout tovább csővezetékelhető maradjon.",
      ],
      en: [
        "Parser.pm uses the numeric time-zone offset to compute the request instant; it accepts numeric IPv4 and IPv6 clients and normalises equivalent IPv6 spellings.",
        "Security.pm computes exact rolling counts over sorted second buckets. An event exactly 60 seconds before the end of a 60-second window is excluded.",
        "Follower.pm buffers unfinished lines, drains the old file on rename-based rotation, and checks previously read bytes to detect truncation.",
        "Report files are created exclusively, so existing files are never overwritten; progress goes to stderr so stdout can be piped into other tools.",
      ],
    },
  },
  features: [
    {
      title: { hu: "Apache és Nginx Combined Log Format", en: "Apache and Nginx Combined Log Format" },
      description: {
        hu: "Escape-elt karakterek az idézett mezőkben, IPv4 és IPv6, UTF-8 dekódolás helyettesítéssel; a nem értelmezhető sorok külön számlálóba kerülnek.",
        en: "Escaped characters in quoted fields, IPv4 and IPv6, UTF-8 decoding with replacement; unparseable lines are counted separately.",
      },
    },
    {
      title: { hu: "Forgalmi statisztikák", en: "Traffic statistics" },
      description: {
        hu: "Leggyakoribb kérési célok és kliensek, átvitt bájtok, órás bontás UTC-ben, dátum- és metódusszűréssel.",
        en: "Top request targets and clients, transferred bytes, hourly UTC breakdown, with date and method filters.",
      },
    },
    {
      title: { hu: "Hibás kérések elemzése", en: "Error analysis" },
      description: {
        hu: "4xx és 5xx válaszok számlálása, és külön rangsor a szerverhibát adó végpontokról.",
        en: "Counts of 4xx and 5xx responses, and a separate ranking of endpoints returning server errors.",
      },
    },
    {
      title: { hu: "Gyanús forgalmi minták", en: "Suspicious traffic patterns" },
      description: {
        hu: "Tartósan nagy forgalom, ismételt 401/403 válaszok és rövid kérésrohamok IP-címenként, állítható küszöbökkel és ablakmérettel.",
        en: "Sustained volume, repeated 401/403 responses and short bursts per IP, with configurable thresholds and window size.",
      },
    },
    {
      title: { hu: "Élő naplókövetés", en: "Live log following" },
      description: {
        hu: "A --follow kapcsolóval a program a meglévő fájl beolvasása után változáskor frissített, összesített pillanatképeket mutat, rotációt és csonkolást is kezelve.",
        en: "With --follow, after reading the existing file the tool shows cumulative snapshots whenever it changes, handling rotation and truncation.",
      },
    },
    {
      title: { hu: "JSON- és CSV-export", en: "JSON and CSV export" },
      description: {
        hu: "A JSON az eredeti értékeket őrzi meg; a CSV a képletszerű cellákat aposztróffal védi a táblázatkezelőkben.",
        en: "JSON preserves the original values; CSV protects formula-like cells with an apostrophe prefix for spreadsheets.",
      },
    },
  ],
  technicalChallenges: [
    {
      title: { hu: "Pontos csúszóablak, sorrendtől függetlenül", en: "Exact sliding windows, independent of order" },
      problem: {
        hu: "A rotált naplófájlok tetszőleges sorrendben érkezhetnek, egy egyszerű, beolvasás közben vezetett ablak pedig ilyenkor hibás csúcsértéket adna.",
        en: "Rotated log files can arrive in any order, and a simple window maintained while reading would then report wrong peaks.",
      },
      solution: {
        hu: "Az Analyzer IP-másodpercenkénti számlálókat tárol SQLite-ban, a Security modul pedig a jelentéskor rendezett vödrökön számolja ki a gördülő összegeket. Minden IP egyszer, a legnagyobb értékével jelenik meg.",
        en: "The Analyzer stores per-IP-per-second counters in SQLite, and the Security module computes rolling sums over sorted buckets at report time. Each IP appears once, with its highest count.",
      },
    },
    {
      title: { hu: "Időzónák és napi határok", en: "Time zones and day boundaries" },
      problem: {
        hu: "Egy +0100 eltolású 01:00:00-s bejegyzés valójában UTC éjfél; a dátumszűrés és az órás bontás enélkül rossz napra sorolná.",
        en: "An entry at 01:00:00 +0100 is really midnight UTC; without accounting for that, date filtering and the hourly breakdown would assign it to the wrong day.",
      },
      solution: {
        hu: "A Parser a numerikus eltolásból számolja a kérés UTC-pillanatát, a tört órás eltolásokat is beleértve; az inkluzív UTC-dátumhatárokat külön tesztek fedik le.",
        en: "The Parser computes the UTC instant from the numeric offset, including fractional-hour offsets; inclusive UTC date boundaries are covered by dedicated tests.",
      },
    },
    {
      title: { hu: "Rotáció és csonkolás követés közben", en: "Rotation and truncation while following" },
      problem: {
        hu: "Élő követés közben a naplót a logrotate átnevezheti, csonkolhatja, vagy egy sor csak félig kerülhet kiírásra.",
        en: "While following, logrotate may rename or truncate the file, or a line may be only partially written.",
      },
      solution: {
        hu: "A Follower pufferolja a befejezetlen sorokat, eszköz- és inode-azonosítóval ismeri fel az átnevezést, kiolvassa a régi fájl maradékát, és a korábban olvasott bájtok ellenőrzésével észleli a csonkolást. A README a módszer ismert korlátait is leírja.",
        en: "The Follower buffers unfinished lines, detects renames through device and inode identity, drains the rest of the old file, and detects truncation by checking previously read bytes. The README also documents the known limits of this approach.",
      },
    },
  ],
  testing: {
    summary: {
      hu: "A Test2::V0 tesztkészlet a prove -lr t paranccsal fut, a GitHub Actions minden pushnál és pull requestnél Ubuntun futtatja ugyanezt.",
      en: "The Test2::V0 suite runs with prove -lr t, and GitHub Actions runs the same command on Ubuntu for every push and pull request.",
    },
    items: {
      hu: [
        "Skálázási teszt: 120 000 generált bejegyzés streamelése, pontos összesítők 4096 kliensre, hat összesített jelentéssel.",
        "Parser és szűrés: UTC-dátumhatárok, hibás rekordok, metódusszűrés, stabil rangsorok.",
        "Csúszóablak: átfedő ablakok és a küszöbbel pontosan egyező értékek.",
        "Követés: részleges írások, csonkolás, Unix-rotáció, egymást követő pillanatképek.",
        "Regressziós esetek: 256 KiB-os mezők, UTF-8 kimenet, CSV-képletvédelem, tört órás időzóna-eltolások, CLI-exportok.",
      ],
      en: [
        "Scale test: streams 120,000 generated entries and checks exact totals for 4,096 clients across six cumulative reports.",
        "Parsing and filtering: UTC date boundaries, malformed records, method filters, stable rankings.",
        "Sliding windows: overlapping windows and threshold equality.",
        "Following: partial writes, truncation, Unix rotation and successive snapshots.",
        "Regression cases: 256 KiB fields, UTF-8 output, CSV formula prefixes, fractional-hour offsets and CLI exports.",
      ],
    },
  },
  metrics: {
    context: {
      hu: "A bench/follow-baseline.pl egy ideiglenes, Combined Format fájlt generál (másodpercenként 100 kérés, 4096 forgó kliens, 1000 kérési cél), streameli az elemzőn, és 20 000 bejegyzésenként összesített jelentést készít. Egy Windowsos futás eredménye Strawberry Perl 5.42.3 és SQLite 3.51.1 mellett. Gépfüggő érték, a tesztek nem írnak elő időkorlátot.",
      en: "bench/follow-baseline.pl generates a temporary Combined Format file (100 requests per second, 4,096 rotating clients, 1,000 request targets), streams it through the analyser and renders a cumulative report every 20,000 entries. Results from one Windows run with Strawberry Perl 5.42.3 and SQLite 3.51.1. Machine-specific; the tests do not enforce timing thresholds.",
    },
    highlights: [
      { label: { hu: "feldolgozott kérés", en: "requests processed" }, value: "120,000" },
      { label: { hu: "teljes futásidő", en: "total elapsed time" }, value: "6.799 s" },
      { label: { hu: "csúcs memóriahasználat", en: "peak resident memory" }, value: "32.40 MiB" },
      { label: { hu: "végső SQLite-fájl", en: "final SQLite file" }, value: "2.77 MiB" },
    ],
    table: {
      columns: {
        hu: ["Összesített kérések", "Jelentés számítása és megjelenítése", "SQLite-főfájl"],
        en: ["Cumulative requests", "Report calculation and rendering", "Main SQLite file"],
      },
      rows: [
        ["20,000", "42 ms", "589,824 B"],
        ["40,000", "78 ms", "1,036,288 B"],
        ["60,000", "96 ms", "1,531,904 B"],
        ["80,000", "143 ms", "1,966,080 B"],
        ["100,000", "179 ms", "2,445,312 B"],
        ["120,000", "190 ms", "2,899,968 B"],
      ],
    },
    source: "bench/follow-baseline.pl",
  },
  createdAt: "2026-12-01",
  updatedAt: "2026-12-01",
};

export default logscope;
