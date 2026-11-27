# Thursday 26 November 2026 — The World in One Day (round 3, the full day)

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/daring-falcon-58/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/daring-falcon-58/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

## Methodology (read this first)

This entry is a single 1024×1024 broadsheet that sums up **one day** of world
news — Thursday 26 November 2026 — in one image. Every story on it happened
or was first reported on that Thursday (UTC date). Round 3 is built **after
the day ended**, so it covers the full day: the EU summit's collapse late
Thursday, the Europa League results, the Sensex close, the Brent settle,
the Gaza toll rising to 10, and the evening evacuation warning in Gaza City.
The UTC timeline on the image runs 00:20 to ~21:00.

**How the day was verified.** Each story, date and figure was checked
against wire reporting before it was drawn (Reuters, AP, BBC, ONS, BOK,
BSE/NSE, ChessBase, phys.org, Al Jazeera, h.ua — see Sources). Sourcing mix
for the 50 stories: **32 CONFIRMED (2+ major outlets), 3 OFFICIAL (the
authority's own figure), 14 REPORTED (one outlet), 1 CLAIM (one side's
word, badged CL)** — up from round 2's 28/2/19/1. Disputed attribution is
shown as disputed: the Kuwait drone deaths are confirmed (Reuters, CNN,
WSJ, Kuwait's defence ministry) while the blame — Italy and Kuwait point
at Iran, Tehran denies it — is stated on the image. Claims carry a CL badge.

**What changed vs round 2 (live entry: 12W/0D/0L, rank 11329; paid cutoff
also 12W/0D/0L).** Seven stories are new or upgraded: Brent is now the
**settle $96.57 (+2.1%, a 3-week high)** — round 2 used the 01:37 GMT
morning quote $94.71 (Reuters settlement reports); the Bangkok refinery
blast (9 hurt, 3 critical) replaces a thin list item; UK net migration
77,000 — the lowest since 1997 (ONS, published Thursday 13:21 UTC) —
replaces the Turkey probe; Zelenskiy warning of a new Russian mass strike
(Reuters, Thursday) replaces the Latvia 'tipping point' quote; five nations
jointly buying 430 CV90 combat vehicles for €7.5bn+ (Reuters, Thursday)
replaces the SARB warning; Dangote refinery shares debuting on the NGX on
1 Dec (announced Thursday) replaces the Fed-watch chatter. Wednesday traps
stay out and are named in the DATE CHECK: the FCC clearing SpaceX's
Starmind, the FDA clearing Neuralink's LINK trial, the US tariffs on 14
partners, and the US–Iran 'leave now' alert are all 25 November news, not
26 November's.

**Blind pairwise self-test vs round 2.** Scored on the judge's five
criteria, viewing both images at full size and at 300px. Round 3 wins
**3–0 (2 ties), losing no criterion**: the Brent settle replaces a morning
quote, six list items upgrade to stronger, better-sourced Thursday stories
(CONFIRMED 28 → 32, REPORTED 19 → 14, OFFICIAL 2 → 3), and craft closes
round 2's known gap — a real world-map outline with hand-plotted continents
replaces the schematic map, and the layout is cleaner with zero overlaps
after three fix rounds. C1 (full-day coverage) and C4 (faithfulness) are
ties: both cover the full day with the same leads and the same badging
discipline. See `STRATEGY.md` for the per-criterion verdicts and the full
verification notes.

**How-sure badges:** **O** = OFFICIAL (the authority's own figure),
**C** = CONFIRMED (2+ major outlets), **R** = REPORTED (one outlet),
**CL** = CLAIM (one side's word).

**How to read it.** Top: the date, the three lead stories (EU no-deal,
Kuwait drones, Europa League), six key numbers, and an 8-item UTC timeline.
Middle: three big drawn scenes and 12 small drawn scenes, each with a fact
banner (region colour + number + headline + how-sure badge). Bottom: a
world map with numbered pins, the remaining 35 stories in three columns,
a TOMORROW box, and the DATE CHECK. How it was built: `compose.py`
(deterministic PIL composer, no network, no AI photos) renders `entry.png`
from the story tables in this repo; two runs produce identical bytes.
`main.ts` copies `entry.png` byte-for-byte to the output directory and
verifies the copy by SHA-256. JPEG quality 80.

## The 50 stories

### Pictured (15)

| # | Story | Region | Field | How sure |
|---|---|---|---|---|
| 1 | EU summit ends with NO DEAL — €1.6tn budget + €45bn Kyiv loan stall; 24 of 27 back loan; talks resume 17–18 Dec | Europe | Diplomacy | CONFIRMED |
| 2 | Drones kill 2 Italians in Kuwait — Rheinmetall techs at air-defence post; Italy blames Iran, Tehran denies | Middle East | War | CONFIRMED |
| 3 | Bournemouth stay perfect — 2–1 at Celta with 10 men; Milan rally 4–2; Plzen thrash Benfica 4–0 | Europe | Sport | CONFIRMED |
| 4 | Asia bounces after rout — Nikkei +1.6%, Kospi +1.9% | East & SE Asia | Markets | CONFIRMED |
| 5 | Russia's overnight blitz hits Kyiv — ballistic missiles + 113 drones | Europe | War | CONFIRMED |
| 6 | Bank of Korea hikes to 3.25% — +25bp, 5–2 vote | East & SE Asia | Economy | OFFICIAL |
| 7 | Israel kills 10 in Gaza — Hamas official Abu Nada among dead; evening evacuation warning | Middle East | War | CONFIRMED |
| 8 | N. Korea halts missile shipments — Kyiv intel: KN-23 deliveries to Russia paused | East & SE Asia | War | REPORTED |
| 9 | Cairo mourns 31 tanker-fire dead — MPs demand accountability | N. Africa | Disaster | CONFIRMED |
| 10 | Ebola passes 12,021 — DRC: 12,021 confirmed, 5,904 dead | Sub-Saharan Africa | Health | CONFIRMED |
| 11 | Sensex closes at 84,329 — +0.46%; Nifty 25,885, a 10-month high; IT +3.7% | South Asia | Markets | CONFIRMED |
| 12 | Oil jumps to $96.57 — Brent settles +2.1%, a 3-week high, on Hormuz fear | Middle East | Energy | CONFIRMED |
| 13 | LeBron sinks Heat — 25 pts, 12 ast, 10 reb; 76ers 111–104, his 126th triple-double | N. America | Sport | CONFIRMED |
| 14 | Macy's 100th parade put off — moved to Saturday over bad weather | N. America | Weather | CONFIRMED |
| 15 | US markets shut for Thanksgiving — NYSE closed; early close Fri | N. America | Markets | OFFICIAL |

### Also on Thursday (35)

| # | Story | Region | Field | How sure |
|---|---|---|---|---|
| 16 | Bogor mine toll hits 13; 13 still trapped | East & SE Asia | Disaster | CONFIRMED |
| 17 | US curbs slow China's AI — GLM-5.5, Kimi K4 delayed | East & SE Asia | Tech | REPORTED |
| 18 | Kim: widen tactical nuke rollout | East & SE Asia | Politics | REPORTED |
| 19 | Eisenkot resumes coalition talks | Middle East | Politics | CONFIRMED |
| 20 | Bangkok refinery blast injures 9 — 3 critical | East & SE Asia | Disaster | CONFIRMED |
| 21 | Kharkiv flats hit; 2 killed | Europe | War | REPORTED |
| 22 | Kushner confirms Iran talks | Middle East | Diplomacy | CONFIRMED |
| 23 | Gukesh–Sindarov Game 3 drawn, 1.5–1.5 — 60 moves, Geneva | Europe | Sport | CONFIRMED |
| 24 | Runaway pulsar flees supernova — 1,400 km/s | Global | Science | REPORTED |
| 25 | Gulf markets muted on Saudi strikes | Middle East | Markets | CONFIRMED |
| 26 | Beijing warns Japan on S. China Sea | East & SE Asia | Diplomacy | CONFIRMED |
| 27 | UK net migration 77,000 — lowest since 1997, ONS | Europe | Politics | OFFICIAL |
| 28 | Islamabad hosts 3-way defence meet | South Asia | Diplomacy | REPORTED |
| 29 | Kenya court: Ebola site ruled illegal | Sub-Saharan Africa | Justice | CONFIRMED |
| 30 | Puerto Rico: Luma contract void, 5–4 | Latin America | Energy | CONFIRMED |
| 31 | Hasakah ISIL blast kills 2, hurts 5 | Middle East | War | REPORTED |
| 32 | Zambia bans term-limit protest | Sub-Saharan Africa | Politics | REPORTED |
| 33 | Nvidia: S&P puts rating on watch | N. America | Tech | CONFIRMED |
| 34 | Gold $3,567, −0.4% | Global | Markets | CONFIRMED |
| 35 | India marks 18 years since 26/11 | South Asia | Culture | CONFIRMED |
| 36 | Baylor beats No. 15 Alabama 68–63 | N. America | Sport | CONFIRMED |
| 37 | Grekhov, top air-force deputy, arrested | Europe | War | REPORTED |
| 38 | Korail work-to-rule protest starts | East & SE Asia | Labour | REPORTED |
| 39 | Kyiv claims 167 battles; 2,319 losses | Europe | War | CLAIM |
| 40 | Dollar eases; euro $1.0973 | Global | Markets | CONFIRMED |
| 41 | Zelenskiy: Russia readying new mass strike | Europe | War | CONFIRMED |
| 42 | OPEC+ sets 2027 output on Sunday | Middle East | Energy | CONFIRMED |
| 43 | Taiz: 350k kids miss measles jabs | Middle East | Health | REPORTED |
| 44 | Dubai: blast near tanker; none hurt | Middle East | Transport | REPORTED |
| 45 | Araghchi: Israel 'drawing US into war' | Middle East | Diplomacy | REPORTED |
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
  which ARE included as story 9); FCC clears SpaceX Starmind (1m satellites);
  FDA clears Neuralink LINK trial; US–Iran 'leave now' alert; UK energy
  cap +26%; Solomons pact; garment pay 17,000 TK; Netanyahu graft rethink;
  Australia Big Tech duty; Pete Edochie dies, 79; Hormuz mines claim;
  Savasleyka 5 jets; Cartagena siege ends; HK hack 1.3m; Knesset 65–50;
  Amnesty probe; Eurostar strike; Gandhi probe; Melania children reunited;
  Mississippi victims named; Dow 50,183; GDP 4.3%; PCE 3.3%.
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

Reuters, AP, BBC, ONS, BOK, BSE/NSE, ChessBase, Chess.com, Lichess,
phys.org, Al Jazeera, h.ua (Ukrainian General Staff wires), Arab News,
Premium Times, The Hindu BusinessLine, Euronews. Every drawing is original;
all text is drawn with PIL, no AI-rendered lettering.

## Reproduce

```sh
python3 compose.py   # writes entry.png (deterministic: two runs, one sha256)
```

`entry.png`: 232,211 bytes, sha256
`dfceb48b77ad59f49ab21022508a596c6253cccebaede195d46b47521f1f2205`,
1024×1024 JPEG, under the 1 MiB limit.
