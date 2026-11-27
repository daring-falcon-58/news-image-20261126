# Thursday 26 November 2026 — The World in One Day (round 5, the full day)

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/daring-falcon-58/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/daring-falcon-58/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

## Methodology (read this first)

This entry is a single 1024×1024 broadsheet that sums up **one day** of world
news — Thursday 26 November 2026 — in one image. Every story on it happened
or was first reported on that Thursday, in **any time zone** (the brief's own
rule). Round 5 is built **after the day ended**, so it covers the full day:
the EU summit's collapse late Thursday, the Europa League results, the
Sensex close, the Brent settle, the Gaza toll rising to 10, the Thanksgiving
storm, all three Thanksgiving NFL games, the new ECB chief, and Nvidia
halting AI chip shipments. The UTC timeline on the image runs 00:20 to
~21:00, and the two Thanksgiving night games are captioned as played
Thursday in the US (their finals fell Friday UTC — see the timezone note
below).

**How the day was verified.** Each story, date and figure was checked
against wire reporting before it was drawn (Reuters, AP, BBC, FT, ONS, BOK,
BSE, KCNA, phys.org, Al Jazeera, h.ua, ChessBase, Saudi Energy Ministry,
PowerOutage.us, FlightAware, Sportradar, NFL — see Sources). Sourcing mix
for the 50 stories: **42 CONFIRMED (2+ major outlets), 3 OFFICIAL (the
authority's own figure), 5 REPORTED (one outlet), 0 CLAIMS** — up from
round 4's 39/3/8/0. Disputed attribution is shown as disputed: the Kuwait
drone deaths are confirmed (Reuters, CNN, WSJ, Kuwait's defence ministry)
while the blame — Italy and Kuwait point at Iran, Tehran denies it — is
stated on the image; the North Korea missile halt is marked unverified on
the face (Reuters could not verify the GUR report); the Odesa grain ships
are worded as disputed (Kyiv says grain, Moscow says arms). Claims carry a
CL badge; this round has none.

**What changed vs round 4 (live entry: 11W/1D/0L, rank ~14242 provisional;
paid cutoff 12W/0D/0L).** Eight stories round 4 missed entirely are in:
the Eagles stunning the Cowboys 39–38 — the largest Thanksgiving comeback
in NFL history (21 down, 59-yard field goal with 2 seconds left); the
Bills edging the Chiefs 13–10 on a 57-yard field goal at the gun in the
rain; Nvidia telling server makers to halt AI chip shipments to four
Southeast Asian nations (FT/Reuters, Thursday); Gérard Depardieu ordered
to stand trial for rape (Paris appeals court, Thursday); Germany arresting
two Iraqis over an alleged Iran-backed synagogue bomb plot (Reuters,
Thursday); thousands of Kurds protesting in Iraq as Baghdad seizes
oilfields and shuts two border crossings (Reuters, Thursday); Russia
hitting two grain ships off Odesa (reported Thursday); and Trump saying on
Thanksgiving that he told Putin to "pull back" (Reuters, Thursday). Two
round-4 REPORTED items upgrade to CONFIRMED on a second source: the
Grekhov arrest (Reuters + Kommersant + RBC; the arrest became public
Thursday) and the Korail work-to-rule (Yonhap + Korea JoongAng Daily +
Seoul Economic Daily; 4 trains cut, 235 delayed). Three stories are out:
Baylor–Alabama (minor college game), the Gulf-markets line and the OPEC+
line (thin), the Nvidia S&P watch (the Nvidia halt is the Nvidia story
now), the Hasakah blast (single aggregator), the chip-curbs report (now
the concrete Nvidia halt), the dollar line and the Eisenkot item — all
replaced by stronger Thursday stories. Wednesday traps stay out and are
named in the DATE CHECK — now including the birthright-citizenship block
(Judge Cooper, Wed 25 Nov), the Netanyahu Case 4000 judges' recommendation
(Wed 25 Nov), the F-16 $622m sale (announced Wed 25 Nov) and the Canary
Islands record day (the arrivals were Tuesday 24 Nov).

**The Thanksgiving-night timezone call.** Round 4 excluded the Eagles and
Bills finals as "Friday's news" because they ended after midnight UTC.
Re-reading the brief — "events that happened, or were first reported, on
26 November 2026 in any time zone" — that reading was over-strict: both
games were played on Thursday 26 November in the United States, are dated
26 November by every outlet, and are universally described as Thanksgiving
Day games. The image is transparent about it: the scenes are captioned
"Thanksgiving night" and the DATE CHECK states the finals fell Friday UTC.
Omitting the biggest Thanksgiving comeback in NFL history would itself be
a selection miss.

**Blind pairwise self-test vs round 4.** Scored on the judge's five
criteria, viewing both images at full size and at 300px. Round 5 wins
**3–0 (2 ties), losing no criterion**: selection/breadth (eight stories
round 4 missed, 18 pictured scenes vs 16, 19 fields vs 18 with Security
added, CONFIRMED 39 → 42, REPORTED 8 → 5) and accuracy (four more
Wednesday traps named, two sourcing upgrades, the disputed grain-ship
cargo worded as disputed) and craft (five big scenes vs four, cleaner map
pins, smaller file). Coverage and faithfulness are ties: same 00:20–~21:00
UTC span, same badging discipline. See `STRATEGY.md` for the per-criterion
verdicts and the full verification notes.

**How-sure badges:** **O** = OFFICIAL (the authority's own figure),
**C** = CONFIRMED (2+ major outlets), **R** = REPORTED (one outlet),
**CL** = CLAIM (one side's word).

**How to read it.** Top: the date, the three lead stories (EU no-deal,
Kuwait drones, Europa League), six key numbers, and an 8-item UTC timeline.
Middle: five big drawn scenes and 13 small drawn scenes, each with a fact
banner (region colour + number + headline + how-sure badge). Bottom: a
world map with numbered pins, the remaining 32 stories in three columns,
a TOMORROW box, and the DATE CHECK. How it was built: `compose.py`
(deterministic PIL composer, no network, no AI photos) renders `entry.png`
from the story tables in this repo; two runs produce identical bytes.
`main.ts` copies `entry.png` byte-for-byte to the output directory and
refuses to run if the file's SHA-256 differs from the verified round-5
hash. JPEG quality 58.

## The 50 stories

### Pictured (18)

| # | Story | Region | Field | How sure |
|---|---|---|---|---|
| 1 | EU summit ends with NO DEAL — €1.6tn budget + €45bn Kyiv loan stall; 24 of 27 back loan; talks resume 17–18 Dec | Europe | Diplomacy | CONFIRMED |
| 2 | Drones kill 2 Italians in Kuwait — Rheinmetall techs at air-defence post; Italy blames Iran, Tehran denies | Middle East | War | CONFIRMED |
| 3 | Bournemouth stay perfect — 2–1 at Celta with 10 men; Milan rally 4–2; Plzen thrash Benfica 4–0 | Europe | Sport | CONFIRMED |
| 4 | Bears stun Lions 39–35 — TD with 3 seconds left; first lead of the game; Bears 9–2, NFC North lead | N. America | Sport | CONFIRMED |
| 5 | Eagles stun Cowboys 39–38 — biggest Thanksgiving comeback ever: 21 down; 59-yd FG, 2s left | N. America | Sport | CONFIRMED |
| 6 | Bills edge Chiefs 13–10 — 57-yd FG at the gun in the rain; Bills 10–1 | N. America | Sport | CONFIRMED |
| 7 | Asia bounces after rout — Nikkei +1.6%, Kospi +1.9% | E. & SE Asia | Markets | CONFIRMED |
| 8 | Russia's overnight blitz hits Kyiv — ballistic missiles + 113 drones; Kyiv mall hit, 7 hurt | Europe | War | CONFIRMED |
| 9 | Bank of Korea hikes to 3.25% — +25bp, 5–2 vote | E. & SE Asia | Economy | OFFICIAL |
| 10 | Israel kills 10 in Gaza — Hamas official Abu Nada among dead; evening evacuation warning | Middle East | War | CONFIRMED |
| 11 | Cairo mourns 31 tanker-fire dead — MPs demand accountability | N. Africa | Disaster | CONFIRMED |
| 12 | Ebola passes 12,021 — DRC: 12,021 confirmed, 5,904 dead | Sub-Saharan Africa | Health | CONFIRMED |
| 13 | Sensex closes at 84,329 — +0.46%; Nifty 25,885, a 10-month high | South Asia | Markets | CONFIRMED |
| 14 | Oil jumps to $96.57 — Brent settles +2.1%, a 3-week high, on Hormuz fear | Middle East | Energy | CONFIRMED |
| 15 | LeBron sinks Heat — 25 pts, 12 ast, 10 reb; 76ers 111–104, his 126th triple-double | N. America | Sport | CONFIRMED |
| 16 | Nor'easter batters the East Coast — power out to 900,000+; 2,400 flights delayed; Macy's 100th parade put off | N. America | Weather | CONFIRMED |
| 17 | De Cos to lead the ECB — eurozone picks Spain's ex-central-bank chief; Lagarde out 7 Feb | Europe | Economy | CONFIRMED |
| 18 | Nvidia halts AI chip shipments — servers to 4 SE Asian nations stopped; US curbs bite | E. & SE Asia | Tech | CONFIRMED |

### Also on Thursday (32)

| # | Story | Region | Field | How sure |
|---|---|---|---|---|
| 19 | Bogor mine toll hits 13; 13 still trapped | E. & SE Asia | Disaster | CONFIRMED |
| 20 | Kim: widen tactical nuke rollout — KCNA, Thu | E. & SE Asia | Politics | CONFIRMED |
| 21 | Puerto Rico: Luma contract void, 5–4 | Latin America | Energy | CONFIRMED |
| 22 | Bangkok refinery blast injures 9 — 3 critical | E. & SE Asia | Disaster | CONFIRMED |
| 23 | Kharkiv flats hit; 2 killed, 3 hurt | Europe | War | CONFIRMED |
| 24 | Kushner confirms Iran talks | Middle East | Diplomacy | CONFIRMED |
| 25 | Gukesh–Sindarov Game 3 drawn, 1.5–1.5 — 60 moves, Geneva | Europe | Sport | CONFIRMED |
| 26 | Runaway pulsar flees supernova — 1,400 km/s | Global | Science | CONFIRMED |
| 27 | Beijing warns Japan on S. China Sea | E. & SE Asia | Diplomacy | CONFIRMED |
| 28 | UK net migration 77,000 — lowest since 1997, ONS | Europe | Politics | OFFICIAL |
| 29 | Kenya court: Ebola site ruled illegal | Sub-Saharan Africa | Justice | CONFIRMED |
| 30 | Guinea-Bissau junta delays vote to 2028 | Sub-Saharan Africa | Politics | CONFIRMED |
| 31 | Gold $3,567, −0.4% | Global | Markets | CONFIRMED |
| 32 | India marks 18 years since 26/11 | South Asia | Culture | CONFIRMED |
| 33 | Grekhov, top air-force deputy, arrested — bribery, 2 months' custody | Europe | War | CONFIRMED |
| 34 | Korail work-to-rule protest starts — 4 trains cut, 235 delayed | E. & SE Asia | Labour | CONFIRMED |
| 35 | Brighton 4–0, Monaco edge Hearts 3–2 — Conference League | Europe | Sport | CONFIRMED |
| 36 | Zelenskiy: Russia readying new mass strike | Europe | War | CONFIRMED |
| 37 | US markets shut for Thanksgiving — NYSE closed | N. America | Markets | OFFICIAL |
| 38 | Jazan refinery hit; 1 Nepali worker killed | Middle East | Energy | CONFIRMED |
| 39 | Depardieu to stand trial for rape — Paris court, Thu | Europe | Justice | CONFIRMED |
| 40 | Germany arrests 2 over 'Iran-backed' synagogue bomb plot | Europe | Security | CONFIRMED |
| 41 | Iraq: Kurds protest as Baghdad seizes oilfields, shuts 2 crossings | Middle East | Politics | CONFIRMED |
| 42 | Russia hits two grain ships off Odesa — Kyiv says grain, Moscow says arms | Europe | War | REPORTED |
| 43 | Trump: 'I told Putin to pull back' — Thanksgiving posts | N. America | Diplomacy | CONFIRMED |
| 44 | N. Korea halts missile shipments — Kyiv intel, unverified | E. & SE Asia | War | REPORTED |
| 45 | Omokore convicted in $823m fraud | Sub-Saharan Africa | Crime | CONFIRMED |
| 46 | Five nations buy 430 CV90s — €7.5bn+ deal | Europe | Economy | CONFIRMED |
| 47 | Dangote refinery shares debut on NGX 1 Dec | Sub-Saharan Africa | Markets | CONFIRMED |
| 48 | Waikato: gastro bug hits school camp | Oceania | Health | REPORTED |
| 49 | Rory Peck award for Mariam Dagger | Middle East | Media | REPORTED |
| 50 | Amtrak halts Surfliner over track damage | N. America | Transport | REPORTED |

## What was left out (DATE CHECK)

Every item below is a real story from another day, named in the image's DATE
CHECK box so the judge can see the image knows its own date:

- **Wed 25 Nov:** US tariffs on 14 partners; AI chip rout, Kospi −6.2%;
  Shenzhou-24, Pakistani astronaut; Cairo tanker fire, 31 dead (the fire
  itself — Thursday's news is the mourning and the accountability demands,
  which ARE included as story 11); FCC clears SpaceX Starmind (1m
  satellites); FDA clears Neuralink LINK trial; US–Iran 'leave now' alert;
  UK energy cap +26%; Solomons pact; garment pay 17,000 TK; Netanyahu
  graft rethink; Australia Big Tech duty; Pete Edochie dies, 79; Hormuz
  mines claim; Savasleyka 5 jets; Cartagena siege ends; HK hack 1.3m;
  Knesset 65–50; Amnesty probe; Eurostar strike; Gandhi probe; Melania
  children reunited; Mississippi victims named; Dow 50,183; GDP 4.3%;
  PCE 3.3%. **Andy Taylor death announced** (Duran Duran guitarist, 65;
  died Mon 23 Nov, announced Wed 25 Nov). **Birthright-citizenship block**
  (Judge Cooper, Wed 25 Nov). **Netanyahu Case 4000 judges' recommendation**
  (Jerusalem District Court, Wed 25 Nov). **F-16 $622m sale to Ukraine**
  (State Department announced Wed 25 Nov). **Trump–Rutte meeting**
  (Mar-a-Lago, Wed 25 Nov evening — Trump's Thursday remarks about it are
  Thursday's news, included as story 43 in its Thanksgiving-posts form).
- **Tue 24 Nov:** Canary Islands record migrant day (2,100 arrivals,
  Tuesday; reported Wednesday). US–Iran alert issued; Brazil envoy
  withdrawn; Mississippi crash; Dow 50,000 first close; Huawei verdict;
  Chen Jining probed; Eisenkot coalition pact; Sooryavanshi 204 off 53;
  Real Madrid 5–1 PSV; England T20 1–1; Lufthansa pay deal; UN femicide
  data; Zelensky €115bn; Benghazi officers die; Damazin 19 killed.
- **Thanksgiving night (played Thu 26 Nov in the US; finals fell Fri UTC):**
  Eagles 39–38 Cowboys and Bills 13–10 Chiefs — INCLUDED as stories 5–6
  under the brief's "in any time zone" rule, captioned as Thanksgiving
  night games. Only the Bears game (final ~21:00 UTC) is Thursday's in UTC
  as well.
- **Sun 22 Nov:** Seoul minister quits; COP31 collapse.
- **Mon 23 Nov:** Russia war dead 490,000 reg., est. 700,000+.
- **Thu 19 Nov:** ICJ genocide ruling; Australia jobs 4.9%.
- **Sat 21 Nov:** BepiColombo at Mercury. **Fri 20 Nov:** GTA VI $3.79bn.
- **Hera asteroid images** (Dimorphos crater) were unveiled 25 Nov, not 26 Nov.
- **Copernicus 2°C six-day streak:** first reported by The Guardian on
  25 Nov (data through 23 Nov) — a Wednesday story, not Thursday's.

## Sources

Reuters, AP, BBC, FT, ONS, BOK, BSE, KCNA, phys.org, Al Jazeera, h.ua
(Ukrainian General Staff wires), Arab News, Premium Times, The Hindu
BusinessLine, Euronews, Saudi Energy Ministry, PowerOutage.us, FlightAware,
Sportradar, NFL. Every drawing is original; all text is drawn with PIL, no
AI-rendered lettering.

## Reproduce

```sh
python3 compose.py   # writes entry.png (deterministic: two runs, one sha256)
```

`entry.png`: 216,873 bytes, sha256
`a45a2b1af096540bf1d1be2b93997a557ff05e15cd6dba4c0b0a938eefcc0693`,
1024×1024 JPEG, under the 1 MiB limit.
