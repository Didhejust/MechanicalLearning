# Accuracy-review packet for MechanicalLearning

An AI session wrote every lesson, formula, default, quiz and glossary entry on this site. This packet pulls out every checkable claim, with its file and line, and adds a second AI pass that marks what it thinks is right (✅), questionable (⚠️) or likely wrong (❌). **Nothing on the site was changed.** The AI marks are opinions to be confirmed or overruled; the numbers were recomputed by running the real physics modules.

## What to do

1. Start with `00-priority-flags.md` (259 flagged items, worst first: misconceptions → safety gaps → wrong numbers → oversimplifications → wording).
2. Open the sheet for your bay (`<bay>.md`, or `workbench-<tool>.md`). Each table row is one item: **ID | Item (quoted) | Source file:line | Your check (AI) | Reviewer mark | Reviewer note**.
3. In *Reviewer mark* write **✅** (correct as is), **❌** (wrong) or **✏️** (needs an edit; say what in the note). Leave rows you did not look at blank – blank means "not reviewed", not "approved".
4. Prefer paper? Print `packet.html` to PDF (one bay per page break, tick boxes and note lines on every row, table of contents, live page paths in each bay header) and write on it.
5. Hand the marked files (or scans) back. The build session maps your marks to the IDs (e.g. `HYD-L-41`) and applies the edits. IDs follow source order, so do not renumber rows. Marks in a bay file win over marks in the priority list.

## Files

| Bay / tool | File | ID prefix | Items | Flagged |
|---|---|---|---|---|
| Brakes | `brakes.md` | BRK | 129 | 15 |
| Cooling | `cooling.md` | COO | 147 | 14 |
| Diagnostics | `diagnostics.md` | DIA | 202 | 13 |
| Diesel | `diesel.md` | DSL | 173 | 20 |
| Driveline | `driveline.md` | DRV | 152 | 14 |
| Vehicle dynamics | `dynamics.md` | DYN | 138 | 11 |
| Electrical | `electrical.md` | ELC | 142 | 13 |
| Engine | `engine.md` | ENG | 134 | 9 |
| EV and hybrid | `ev-hybrid.md` | EVH | 190 | 11 |
| Fuel and ignition | `fuel-ignition.md` | FUL | 144 | 13 |
| HVAC (air conditioning) | `hvac.md` | HVC | 168 | 11 |
| Hydraulics | `hydraulics.md` | HYD | 188 | 24 |
| Lighting | `lighting.md` | LIT | 167 | 10 |
| Maintenance | `maintenance.md` | MNT | 151 | 10 |
| Pneumatics | `pneumatics.md` | PNE | 172 | 12 |
| Sensors | `sensors.md` | SEN | 169 | 8 |
| Suspension | `suspension.md` | SUS | 163 | 11 |
| Tires | `tires.md` | TIR | 170 | 12 |
| Transmission | `transmission.md` | TRN | 137 | 10 |
| Workbench: Engine displacement | `workbench-displacement.md` | WDP | 61 | 4 |
| Workbench: Gear ratio | `workbench-gear-ratio.md` | WGR | 60 | 4 |
| Workbench: Tire & rim size | `workbench-tire-size.md` | WTS | 74 | 6 |
| Workbench: Torque & units | `workbench-torque-units.md` | WTQ | 57 | 4 |

Also: `00-priority-flags.md` (all flags + cross-bay inconsistencies + sources) and `packet.html` (everything, printable).

ID letters: **L** lesson claims (incl. rig messages and parts panels), **F** formulas/constants, **D** defaults/presets, **Q** quiz questions, **C** trouble codes, **K** case files, **X** other diagnostic data, **S** safety callouts (existing and *missing* ones, marked `-M#`), **G** glossary. Totals: L 1349 · F 529 · D 261 · G 469 · Q 444 · S 120 · K 20 · C 56 · X 40 = 3288 items.

## Time estimate

| Pass | What | Rows | Time |
|---|---|---|---|
| 1. Must do | Priority flags + safety gaps + wrong-number items | ≈ 259 | 3–4 h |
| 2. Should do | Formulas, defaults, quizzes and codes/cases for your own specialty (hydraulics, brakes, pneumatics, tires, cooling, HVAC, driveline) | ≈ 600 | 2–3 h |
| 3. Skim | Lesson text and glossary in every bay (most rows are plain restatements the AI marked ✅) | ≈ 1 800 | 3–4 h |

A subject-matter expert reviewing only their own bays can finish passes 1–2 in about half a day.

## Caveats

- The AI pass is not a licensed review. Items marked ✅ were read, but plain agreement is not proof.
- DTC titles were compared with SAE J2012-DA wording from memory, not against the paywalled standard. The R-134a table, SAE J300 limits, load-index table, ISO 898 bolt data and brake-fluid boiling points were checked against standard values; brake-fluid water uptake and ethylene-glycol freezing points were spot-checked on the web (links in `00-priority-flags.md`).
- Where sources disagree (glycol freezing at 60 %) the sheet says so instead of picking one.
- Item text is truncated for display; follow the file:line link for the full text.
