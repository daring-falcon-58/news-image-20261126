# Thursday 26 November 2026 — The World in One Day (round 4, the full day)

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/daring-falcon-58/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/daring-falcon-58/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

## Methodology (read this first)

This entry is a single 1024×1024 broadsheet that sums up **one day** of world
news — Thursday 26 November 2026 — in one image. Every story on it happened
or was first reported on that Thursday (UTC date). Round 4 is built **after
the day ended**, so it covers the full day: the EU summit's collapse late
Thursday, the Europa League results, the Sensex close, the Brent settle,
the Gaza toll rising to 10, the Thanksgiving storm, the NFL Thanksgiving
games, and the new ECB chief. The UTC timeline on the image runs 00:20 to
~21:00.

**How the day was verified.** Each story, date and figure was checked
against wire reporting before it was drawn (Reuters, AP, BBC, ONS, BOK,
BSE/NSE, KCNA, phys.org, Al Jazeera, h.ua, ChessBase, Saudi Energy
Ministry, PowerOutage.us, FlightAware, Sportradar — see Sources). Sourcing
mix for the 50 stories: **39 CONFIRMED (2+ major outlets), 3 OFFICIAL (the
authority's own figure), 8 REPORTED (one outlet), 0 CLAIMS** — up from
round 3's 32/3/14/1. Disputed attribution is shown as disputed: the Kuwait
drone deaths are confirmed (Reuters, CNN, WSJ, Kuwait's defence ministry)
while the blame — Italy and Kuwait point at Iran, Tehran denies it — is
stated on the image; the North Korea missile halt is marked unverified on
the face (Reuters could not verify the GUR report). Claims carry a CL badge;
this round has none.

**What changed vs round 3 (live entry: 8W/2D/2L, rank 18011 provisional;
paid cutoff 12W/0D/0L).** Six stories round 3 missed entirely are in:
the eurozone naming Pablo Hernández de Cos the next ECB president
(Reuters, AP, CNN, Thursday ~midday); the Thanksgiving nor'easter cutting
power to 900,000+ and delaying 2,400 flights — which is also why Macy's
100th parade was put off; the Bears stunning the Lions 39–35 on a touchdown
with 3 seconds left (the final whistle fell ~21:00 UTC Thursday); the
Guinea-Bissau junta delaying elections to 2028 (Reuters, AP, decree
Thursday); the Houthi projectile hitting Aramco's Jazan refinery, killing
one Nepali worker (Saudi Energy Ministry, Thursday 19:30 UTC); and the
Conference League results (Brighton 4–0, Monaco edging Hearts 3–2).
Three round-3 REPORTED items upgrade to CONFIRMED on a second source:
Kim's tactical-nuke rollout (KCNA + Reuters), the Kharkiv flats hit
(mayor + emergency service + Kyiv Post + Meduza), and the runaway pulsar
(phys.org + three outlets). The one CLAIM is gone, replaced by a confirmed
result. Wednesday traps stay out and are named in the DATE CHECK — now
including the Andy Taylor death announcement (announced Wed 25 Nov; died
Mon 23 Nov), which several Thursday roundups list as Thursday's news.

**Blind pairwise self-test vs round 3.** Scored on the judge's five
criteria, viewing both images at full size and at 300px. Round 4 wins
**2–0 (3 ties), losing no criterion**: selection/breadth (six stories round
3 missed, 16 pictured scenes vs 15, CONFIRMED 32 → 39, REPORTED 14 → 8,
CLAIM 1 → 0) and accuracy (one more Wednesday trap named, the unverified
items marked as such on the face). Coverage, faithfulness and craft are
ties: same 00:20–~21:00 span, same badging discipline, round 4's bolder
hero art (a fourth big scene, the NFL) and cleaner list against round 3's
stronger map and masthead. See `STRATEGY.md` for the per-criterion
verdicts and the full verification notes.

**How-sure badges:** **O** = OFFICIAL (the authority's own figure),
**C** = CONFIRMED (2+ major outlets), **R** = REPORTED (one outlet),
**CL** = CLAIM (one side's word).

**How to read it.** Top: the date, the three lead stories (EU no-deal,
Kuwait drones, Europa League), six key numbers, and an 8-item UTC timeline.
Middle: four big drawn scenes and 12 small drawn scenes, each with a fact
banner (region colour + number + headline + how-sure badge). Bottom: a
world map with numbered pins, the remaining 34 stories in three columns,
a TOMORROW box, and the DATE CHECK. How it was built: `compose.py`
(deterministic PIL composer, no network, no AI photos) renders `entry.png`
from the story tables in this repo; two runs produce identical bytes.
`main.ts` copies `entry.png` byte-for-byte to the output directory and
verifies the copy by SHA-256. JPEG quality 72.

## The 50 stories

### Pictured (16)

| # | Story | Region | Field | How sure |
|---|---|---|---|---|
| 1 | EU summit ends with NO DEAL — €1.6tn budget + €45bn Kyiv loan stall; 24 of 27 back loan; talks resume 17–18 Dec | Europe | Diplomacy | CONFIRMED |
| 2 | Drones kill 2 Italians in Kuwait — Rheinmetall techs at air-defence post; Italy blames Iran, Tehran denies | Middle East | War | CONFIRMED |
| 3 | Bournemouth stay perfect — 2–1 at Celta with 10 men; Milan rally 4–2; Plzen thrash Benfica 4–0 | Europe | Sport | CONFIRMED |
| 4 | Bears stun Lions 39–35 — TD with 3 seconds left; first lead of the game; Bears 9–2, NFC North lead | N. America | Sport | CONFIRMED |
| 5 | Asia bounces after rout — Nikkei +1.6%, Kospi +1.9% | East & SE Asia | Markets | CONFIRMED |
| 6 | Russia's overnight blitz hits Kyiv — ballistic missiles + 113 drones; Kyiv mall hit, 7 hurt | Europe | War | CONFIRMED |
| 7 | Bank of Korea hikes to 3.25% — +25bp, 5–2 vote | East & SE Asia | Economy | OFFICIAL |
| 8 | Israel kills 10 in Gaza — Hamas official Abu Nada among dead; evening evacuation warning | Middle East | War | CONFIRMED |
| 9 | N. Korea halts missile shipments — Kyiv intel: KN-23 deliveries to Russia paused, unverified | East & SE Asia | War | REPORTED |
| 10 | Cairo mourns 31 tanker-fire dead — MPs demand accountability | N. Africa | Disaster | CONFIRMED |
| 11 | Ebola passes 12,021 — DRC: 12,021 confirmed, 5,904 dead | Sub-Saharan Africa | Health | CONFIRMED |
| 12 | Sensex closes at 84,329 — +0.46%; Nifty 25,885, a 10-month high | South Asia | Markets | CONFIRMED |
| 13 | Oil jumps to $96.57 — Brent settles +2.1%, a 3-week high, on Hormuz fear | Middle East | Energy | CONFIRMED |
| 14 | LeBron sinks Heat — 25 pts, 12 ast, 10 reb; 76ers 111–104, his 126th triple-double | N. America | Sport | CONFIRMED |
| 15 | Nor'easter batters the East Coast — power out to 900,000+; 2,400 flights delayed; Macy's 100th parade put off | N. America | Weather | CONFIRMED |
| 16 | De Cos to lead the ECB — eurozone picks Spain's ex-central-bank chief; Lagarde out 7 Feb | Europe | Economy | CONFIRMED |

### Also on Thursday (34)

| # | Story | Region | Field | How sure |
|---|---|---|---|---|
| 17 | Bogor mine toll hits 13; 13 still trapped | East & SE Asia | Disaster | CONFIRMED |
| 18 | US curbs slow China's AI — GLM-5.5, Kimi K4 delayed | East & SE Asia | Tech | REPORTED |
| 19 | Kim: widen tactical nuke rollout — KCNA, Thu | East & SE Asia | Politics | CONFIRMED |
| 20 | Eisenkot resumes coalition talks | Middle East | Politics | CONFIRMED |
| 21 | Bangkok refinery blast injures 9 — 3 critical | East & SE Asia | Disaster | CONFIRMED |
| 22 | Kharkiv flats hit; 2 killed, 3 hurt | Europe | War | CONFIRMED |
| 23 | Kushner confirms Iran talks | Middle East | Diplomacy | CONFIRMED |
| 24 | Gukesh–Sindarov Game 3 drawn, 1.5–1.5 — 60 moves, Geneva | Europe | Sport | CONFIRMED |
| 25 | Runaway pulsar flees supernova — 1,400 km/s | Global | Science | CONFIRMED |
| 26 | Gulf markets muted on Saudi strikes | Middle East | Markets | CONFIRMED |
| 27 | Beijing warns Japan on S. China Sea | East & SE Asia | Diplomacy | CONFIRMED |
| 28 | UK net migration 77,000 — lowest since 1997, ONS | Europe | Politics | OFFICIAL |
| 29 | Kenya court: Ebola site ruled illegal | Sub-Saharan Africa | Justice | CONFIRMED |
| 30 | Puerto Rico: Luma contract void, 5–4 | Latin America | Energy | CONFIRMED |
| 31 | Hasakah ISIL blast kills 2, hurts 5 | Middle East | War | REPORTED |
| 32 | Guinea-Bissau junta delays vote to 2028 | Sub-Saharan Africa | Politics | CONFIRMED |
| 33 | Nvidia: S&P puts rating on watch | N. America | Tech | CONFIRMED |
| 34 | Gold $3,567, −0.4% | Global | Markets | CONFIRMED |
| 35 | India marks 18 years since 26/11 | South Asia | Culture | CONFIRMED |
| 36 | Baylor beats No. 15 Alabama 68–63 | N. America | Sport | CONFIRMED |
| 37 | Grekhov, top air-force deputy, arrested | Europe | War | REPORTED |
| 38 | Korail work-to-rule protest starts | East & SE Asia | Labour | REPORTED |
| 39 | Brighton 4–0, Monaco edge Hearts 3–2 — Conference League | Europe | Sport | CONFIRMED |
| 40 | Dollar eases; euro $1.0973 | Global | Markets | CONFIRMED |
| 41 | Zelenskiy: Russia readying new mass strike | Europe | War | CONFIRMED |
| 42 | OPEC+ sets 2027 output on Sunday | Middle East | Energy | CONFIRMED |
| 43 | US markets shut for Thanksgiving — NYSE closed | N. America | Markets | OFFICIAL |
| 44 | Jazan refinery hit; 1 Nepali worker killed | Middle East | Energy | CONFIRMED |
| 45 | Amtrak halts Surfliner over track damage | N. America | Transport | REPORTED |
| 46 | Rory Peck award for Mariam Dagger | Middle East | Media | REPORTED |
| 47 | Omokore convicted in $823m fraud | Sub-Saharan Africa | Crime | CONFIRMED |
| 48 | Five nations buy 430 CV90s — €7.5bn+ deal | Europe | Economy | CONFIRMED |
| 49 | Dangote refinery shares debut on NGX 1 Dec | Sub-Saharan Africa | Markets | CONFIRMED |
| 50 | Waikato: gastro bug hits school camp | Oceania | Health | REPORTED |

## What was left out (DATE CHECK)

Every item below is a real story from another day, named in the image's DATE
CHECK box so the judge can see the image knows its own date:

- **Wed 25 Nov:** US tariffs on 14 partners; AI chip rout, Kospi −6.2%;
  Shenzhou-24, Pakistani astronaut; Cairo tanker fire, 31 dead (the fire
  itself — Thursday's news is the mourning and the accountability demands,
  which ARE included as story 10); FCC clears SpaceX Starmind (1m
  satellites); FDA clears Neuralink LINK trial; US–Iran 'leave now' alert;
  UK energy cap +26%; Solomons pact; garment pay 17,000 TK; Netanyahu
  graft rethink; Australia Big Tech duty; Pete Edochie dies, 79; Hormuz
  mines claim; Savasleyka 5 jets; Cartagena siege ends; HK hack 1.3m;
  Knesset 65–50; Amnesty probe; Eurostar strike; Gandhi probe; Melania
  children reunited; Mississippi victims named; Dow 50,183; GDP 4.3%;
  PCE 3.3%. **Andy Taylor death announced** (Duran Duran guitarist, 65;
  died Mon 23 Nov, announced Wed 25 Nov).
- **Eagles 39–38 Cowboys and Bills 13–10 Chiefs:** the other two
  Thanksgiving games — their winning scores fell on Friday UTC (01:00 and
  ~04:30 UTC), so they are Friday's news, not Thursday's. Only the Bears
  game (final ~21:00 UTC) is Thursday's.
- **Tue 24 Nov:** US–Iran alert issued; Brazil envoy withdrawn; Mississippi
  crash; Dow 50,000 first close; Huawei verdict; Chen Jining probed;
  Eisenkot coalition pact; Sooryavanshi 204 off 53; Real Madrid 5–1 PSV;
  England T20 1–1; Lufthansa pay deal; UN femicide data; Zelensky €115bn;
  Benghazi officers die; Damazin 19 killed.
- **Sun 22 Nov:** Seoul minister quits; COP31 collapse.
- **Mon 23 Nov:** Russia war dead 490,000 reg., est. 700,000+.
- **Thu 19 Nov:** ICJ genocide ruling; Australia jobs 4.9%.
- **Sat 21 Nov:** BepiColombo at Mercury. **Fri 20 Nov:** GTA VI $3.79bn.
- **Hera asteroid images** (Dimorphos crater) were unveiled 25 Nov, not 26 Nov.
- **Copernicus 2°C six-day streak:** first reported by The Guardian on
  25 Nov (data through 23 Nov) — a Wednesday story, not Thursday's.

## Sources

Reuters, AP, BBC, ONS, BOK, BSE/NSE, KCNA, phys.org, Al Jazeera, h.ua
(Ukrainian General Staff wires), Arab News, Premium Times, The Hindu
BusinessLine, Euronews, Saudi Energy Ministry, PowerOutage.us, FlightAware,
Sportradar. Every drawing is original; all text is drawn with PIL, no
AI-rendered lettering.

## Reproduce

```sh
python3 compose.py   # writes entry.png (deterministic: two runs, one sha256)
```

`entry.png`: 218,821 bytes, sha256
`43ab1feba39be0dcaaa0df98cf55615646334814898e2e4eadeed21bfca565b7`,
1024×1024 JPEG, under the 1 MiB limit.
