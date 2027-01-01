# 03 Molecular Cascade
*The molecular chain reaction from insulin binding its receptor through Akt activation to GLUT4 glucose uptake, and exactly where insulin resistance jams the cascade.*

**In brief:** when insulin reaches a cell, it does not open the glucose transporter directly. It sets off a chain of signals inside the cell, and the last one brings the glucose transporters to the surface. This note follows that chain step by step and shows the two points where misplaced fat interrupts it. That interruption is what "insulin resistance" means at the molecular level. The protein names are long; the table below gives the role of each.

**Words in this note:**
- **GLUT4**: the glucose transporter that insulin moves to the surface of muscle and fat cells
- **IRS-1**: insulin receptor substrate 1, the first relay in insulin's signal inside the cell
- **PI3K**: an enzyme that passes insulin's signal along inside the cell
- **PIP3**: a signaling molecule made by PI3K
- **DAG**: diacylglycerol, a fat fragment that can jam insulin's signal
- **SREBP-1c**: a switch that turns on fat-making in the liver
- **AMPK**: the cell's energy sensor, activated when energy is low
- **HDL**: high-density lipoprotein, the "good" cholesterol carrier
- **LDL**: low-density lipoprotein, the "bad" cholesterol carrier
- **HbA1c**: a blood test showing average blood sugar over about three months
- **TG**: triglycerides, the main fat in the blood

## Why This Matters

In insulin resistance the receptor usually works. The fault lies in the chain of signals inside the cell. Knowing exactly where it is interrupted explains why berberine (a plant supplement), exercise and fasting work at the molecular level, meaning at the level of the molecules inside the cell.

---

## The Players — Quick Reference

| Term | Plain English |
|---|---|
| Insulin Receptor (IR) | The protein on the cell surface that insulin binds |
| Phosphorylation | Sticking a phosphate tag onto a protein — turns it on or off |
| IRS-1 / IRS-2 | First relays inside the cell (IRS-1 dominates in muscle, IRS-2 in liver) |
| PI3K | Enzyme that produces the PIP3 signal |
| PIP2 / PIP3 | Membrane signals — PIP3 is the active one |
| PDK1 + mTORC2 | Two enzymes that together fully activate Akt |
| Akt | The central switch — activates all downstream effects (everything that happens after it in the chain) |
| GLUT4 | The glucose transporter in muscle and fat cells |
| AS160 | Brake keeping GLUT4 closed — Akt releases it |
| GSK3 | Blocks glycogen storage (glycogen is the body's short-term sugar store) — Akt switches it off |
| FOXO1 | Gene switch telling liver to make sugar — Akt removes it from the nucleus |
| mTORC1 / SREBP | Build fat and protein — Akt activates them |
| DAG | Fat byproduct that jams IRS-1 |
| Ceramide | Fat byproduct that disables Akt |
| PKCθ/ε | Enzymes activated by DAG — PKCθ puts a wrong tag on IRS-1 (muscle); PKCε blocks the receptor's own kinase (liver) |
| PP2A | Enzyme activated by ceramide — strips Akt's activation tags |

*An enzyme is a protein that does a job, such as switching another protein on or off. A kinase is an enzyme that switches proteins on or off by adding a phosphate tag.*

---

## The Cascade — Step by Step

### Step 1 — Insulin binds the receptor

- Insulin binds the two α-subunits (alpha parts) of the receptor on the outside of the cell
- This changes the receptor's shape and brings its two inner β-subunits (beta parts) together

### Step 2 — Autophosphorylation (the receptor activates itself)

- The β-subunits tag each other with phosphate groups on tyrosine residues (tyrosine is one of the building blocks of proteins)
- ✅ Rock solid: textbook receptor tyrosine kinase mechanism (a receptor that switches itself on by tagging tyrosines)

### Step 3 — IRS-1 docking (first relay)

- Active receptor phosphorylates IRS-1 (and IRS-2, the main relay in liver)
- Tyrosine-phosphate tags act as docking sites for the next proteins
- Most critical relay point — if jammed here, the whole chain fails
- 🟢 In muscle of people with obesity or type 2 diabetes, insulin's activation of IRS-1–PI3K is sharply reduced, and this tracks glucose disposal, meaning how much sugar the body clears from the blood ([Cusi 2000](https://doi.org/10.1172/JCI7535))

### Step 4 — PI3K produces PIP3

- PI3K docks onto IRS-1, converts PIP2 into PIP3
- PIP3 = the signal that gathers the next proteins at the inner cell membrane
- PTEN erases PIP3 — the natural off-switch

### Step 5 — Akt fully activated

- PIP3 recruits PDK1 and Akt to the membrane
- PDK1 tags Akt at Thr308; mTORC2 tags Akt at Ser473 (Thr308 and Ser473 are two exact spots on the Akt protein)
- Both tags required = Akt fully ON
- *In short:* Akt needs both tags at once; with only one it stays largely inactive.
- ✅ Rock solid: dual phosphorylation is textbook (mTORC2 as the Ser473 kinase: ([Sarbassov 2005](https://doi.org/10.1126/science.1106148)))

### Step 6 — Akt produces four effects at once

**Payoff 1 — Glucose transporters reach the surface**
- Akt switches off brake AS160
- GLUT4 vesicles (tiny bubbles inside the cell that carry the glucose transporters) fuse to the cell surface — glucose flows in
- ✅ Rock solid

**Payoff 2 — Glycogen storage**
- Akt blocks GSK3 → glycogen synthesis ramps up
- ✅ Rock solid

**Payoff 3 — Liver shuts off glucose production**
- Akt ejects FOXO1 from the nucleus (the cell's control center, where the genes are) → the genes PEPCK and G6Pase, which make sugar, go silent
- ✅ Rock solid
- In the whole body, much of insulin's fast suppression of liver glucose output is indirect — by curbing fat breakdown (lipolysis) in fat tissue and by curbing glucagon (the hormone that tells the liver to release sugar) — not only this direct liver signal 🟢 ([Petersen 2018](https://doi.org/10.1152/physrev.00063.2017))

**Payoff 4 — Fat and protein synthesis**
- Akt fires mTORC1 and SREBP-1c → storage and building mode
- ✅ Rock solid: Akt → mTORC1 → SREBP-1c drives fat synthesis in normal physiology
- This branch stays partially active even in insulin resistance, which blocks glucose uptake and keeps promoting fat storage at the same time
- 🟢 The phenomenon ("selective hepatic insulin resistance", hepatic meaning of the liver: high blood sugar plus high triglycerides, the main fat in the blood) is well documented ([Brown 2008](https://doi.org/10.1016/j.cmet.2007.12.009)). 🟡 Its cause is contested: one view is a still-sensitive SREBP-1c branch; another is that excess substrate (glucose diverted from insulin-resistant muscle, plus fatty acids) drives liver fat production largely independent of insulin signaling ([Petersen 2007](https://doi.org/10.1073/pnas.0705408104); [Petersen 2018](https://doi.org/10.1152/physrev.00063.2017))

### Step 7 — The growth branch (MAPK, parallel)

- IRS-1 also feeds: Grb2 → Ras → Raf → MEK → ERK
- Handles cell growth, not glucose — stays active even when metabolic branch fails
- *In short:* insulin's signal also splits off into a second track that tells cells to grow. That track keeps working even when the sugar track is jammed.
- 🟢 In muscle from people with type 2 diabetes, insulin's activation of the MAPK branch was normal while the PI3K branch was nearly absent ([Cusi 2000](https://doi.org/10.1172/JCI7535))

---

## Where Insulin Resistance Breaks the Chain

### Interruption 1 — DAG blocks Step 3 (IRS-1)

- Ectopic fat (fat inside muscle or liver cells) produces DAG — specifically, DAG builds up when fat enters these cells faster than it can be burned or safely stored. Stored fat droplets themselves are fairly inert: endurance athletes carry high muscle fat yet are very insulin sensitive ([Goodpaster 2001](https://doi.org/10.1210/jcem.86.12.8075))
- DAG activates PKCθ (muscle; shown in humans: ([Szendroedi 2014](https://doi.org/10.1073/pnas.1409229111))) or PKCε (liver)
- In muscle, PKCθ slaps an inhibitory (blocking) phosphate tag on a serine of IRS-1 (Ser1101, an exact spot on the protein) — the wrong tag ([Li 2004](https://doi.org/10.1074/jbc.C400186200))
- In liver, PKCε instead tags the insulin receptor itself (Thr1160), blocking its kinase activity ([Petersen 2016](https://doi.org/10.1172/JCI86013))
- The signal relays only weakly — the first relay barely responds
- *In short:* fat that leaks into muscle and liver cells makes a by-product (DAG). DAG activates an enzyme that puts the wrong tag on the first relay, which then responds weakly.
- 🟢 Strong evidence for DAG → PKC → insulin resistance in human muscle and liver
- 🟡 The serine-tag step is less settled: IRS proteins have more than 50 serine/threonine sites with both positive and negative effects, and their exact role in living tissue is debated ([Copps 2012](https://doi.org/10.1007/s00125-012-2644-8))

### Interruption 2 — Ceramide disables Step 5 (Akt)

- Ectopic fat also produces ceramide
- Ceramide activates PP2A, which strips activating phosphates OFF Akt (and PKCζ, which keeps Akt away from the cell's membrane)
- Even if Steps 1–4 worked, the signal dies here
- *In short:* a second fat by-product (ceramide) removes both tags from Akt, so it turns off again.
- 🟢 Strong evidence in cell and animal studies ([Chavez 2012](https://doi.org/10.1016/j.cmet.2012.04.002))
- 🟡 In humans the data are less consistent than for DAG ([Petersen 2018](https://doi.org/10.1152/physrev.00063.2017))

### The Paradox

- Both come from fat in the wrong place (other contributors — inflammation, ER stress (strain on the cell's protein-making factory), and high insulin itself — are also proposed 🟡 ([Petersen 2018](https://doi.org/10.1152/physrev.00063.2017)))
- Fat-storage branch (Payoff 4) keeps running while glucose handling is jammed
- The result: glucose uptake is blocked while fat storage continues

---

## Summary

Insulin binds → receptor self-activates → IRS-1 tagged → PI3K lights PIP3 flare → Akt double-tagged ON → GLUT4 opens + glycogen stored + liver shut off + fat built. Resistance = DAG jams the signal at Step 3 (IRS-1 in muscle, the receptor's kinase in liver), ceramide kills Akt at Step 5. Both caused by fat in the wrong place.

*Same thing in everyday words:* insulin binds → a chain of signals carries the message inward → Akt is activated → glucose enters, the excess is stored, the liver stops making sugar, and fat gets built. In insulin resistance, fat in the wrong place jams the chain in two spots, so the sugar message gets lost.

---

## Why Berberine, Exercise & Fasting All Work

- All three activate AMPK (the cell's energy sensor, which switches on when energy runs low) — a parallel route around the interrupted cascade 🟡 (fully true only for exercise; see below)
- AMPK drives GLUT4 to the surface independently of IRS-1 and Akt
- **Exercise:** muscle contraction moves GLUT4 to the surface through signals separate from insulin, and this still works in insulin-resistant muscle ✅. AMPK is one of these signals, but not the only one — no single pathway fully explains it ([Sylow 2017](https://doi.org/10.1038/nrendo.2016.162)) 🟢
- **Berberine:** activates AMPK and moves GLUT4 independently of PI3K in cell and animal studies ([Lee 2006](https://doi.org/10.2337/db06-0006)) 🟢; in humans it likely acts through several routes, and the AMPK bypass as the main explanation is 🟡
- **Fasting / calorie deficit:** works mainly by emptying liver fat and glycogen and lowering insulin, not through a direct AMPK–GLUT4 bypass; that framing is 🔴 interpretation
- This is why they restore insulin sensitivity even when the top of the cascade is broken 🟡 — exercise and weight loss also repair the cascade itself by draining ectopic fat (see Practical Takeaway)

---

## Key Correction

> Insulin usually binds its receptor normally. The interruption is inside — at IRS-1 in muscle or the receptor's own kinase in liver (Step 3, DAG), or at Akt (Step 5, ceramide). The signal arrives and is lost on the way.

---

## In practice

Draining ectopic fat (fat stored where it does not belong) from muscle and liver — through exercise, caloric deficit, or reducing refined carbohydrate load — is the most direct way to clear both interruptions and restore insulin sensitivity. 🟢 In people with type 2 diabetes, losing about 8 kg cut liver fat by about 80% and normalized liver insulin resistance and fasting glucose ([Petersen 2005](https://doi.org/10.2337/diabetes.54.3.603)); in the DiRECT trial, an intensive weight-loss program put 46% of people with recent type 2 diabetes into remission (blood sugar back below the diabetes line without diabetes drugs) at 12 months ([Lean 2018](https://doi.org/10.1016/S0140-6736%2817%2933102-1)). Calorie deficit is the proven driver; cutting refined carbohydrate helps mainly by lowering calories and liver fat production 🟡.

---

## Selective Insulin Resistance — Why Insulin Resistance Makes MORE Fat, Not Less

**The paradox**

If part of insulin's job is to build fat, shouldn't insulin resistance mean *less* fat gets made? It would, if the resistance were uniform across the whole cascade. It is not.

**The mechanism: resistance is pathway-specific, not all-or-nothing**

Back to Step 6 above: Akt produces 4 effects from a single signal. In insulin resistance, these two by-products (DAG at IRS-1, ceramide at Akt) do not switch off all 4 effects equally.

- **Effect 1 (GLUT4/glucose uptake)**: becomes resistant early and severely. It is the pathway most sensitive to the DAG/ceramide jam. 🟢 ([Cusi 2000](https://doi.org/10.1172/JCI7535); [Petersen 2007](https://doi.org/10.1073/pnas.0705408104))
- **Effect 4 (mTORC1/SREBP-1c → fat and protein synthesis)**: in the liver, fat-making stays active and even increases. The literature calls this **"selective hepatic insulin resistance"** 🟢 ([Brown 2008](https://doi.org/10.1016/j.cmet.2007.12.009)): the liver no longer obeys insulin's signal on glucose but keeps making fat. 🟡 Whether this is because the SREBP-1c branch stays "fully responsive" to insulin is debated; part of the extra fat may come from excess substrate (glucose and fatty acids) rather than from the insulin signal ([Petersen 2007](https://doi.org/10.1073/pnas.0705408104); [Petersen 2018](https://doi.org/10.1152/physrev.00063.2017)).

**Why this makes things worse, step by step**

1. Effect 1 is jammed → blood glucose stays high after meals.
2. The pancreas responds the only way it can: it secretes **more insulin** to try to force the resistant glucose pathway open (compensatory hyperinsulinemia).
3. That extra insulin cannot fix the jammed glucose pathway (Steps 3/5 are still blocked), but it **does reach the fat-building pathway, which is still responding** 🟡 (Effect 4, SREBP-1c → ACC/FAS, two fat-making enzymes → de novo lipogenesis, the liver making new fat from sugar; see the Lipid Triad note).
4. Net result: high blood sugar **and** higher triglyceride/fat production at the same time; not in spite of the resistance, but *because of* the compensatory response to it.

**In short**

One hormone governs two processes. When the glucose process stops responding, the body releases more insulin to compensate. The fat-making process still responds, so the additional insulin drives it harder than before the resistance began.

---

**The point to remember: in insulin resistance the hormone still binds; its signal is lost inside the cell, interrupted by misplaced fat. Reducing that fat through exercise and weight loss is the most direct way to restore it.**

## References

**Reviews of many studies:**

- Brown MS et al. (2008). Selective versus total insulin resistance: a pathogenic paradox. *Cell Metab* 7:95. [Brown 2008](https://doi.org/10.1016/j.cmet.2007.12.009)
- Copps KD et al. (2012). Regulation of insulin sensitivity by serine/threonine phosphorylation of insulin receptor substrate proteins IRS1 and IRS2. *Diabetologia* 55:2565. [Copps 2012](https://doi.org/10.1007/s00125-012-2644-8)
- Petersen MC et al. (2018). Mechanisms of Insulin Action and Insulin Resistance. *Physiol Rev* 98:2133. [Petersen 2018](https://doi.org/10.1152/physrev.00063.2017)
- Sylow L et al. (2017). Exercise-stimulated glucose uptake - regulation and implications for glycaemic control. *Nat Rev Endocrinol* 13:133. [Sylow 2017](https://doi.org/10.1038/nrendo.2016.162)

**Single studies and background:**

- Chavez JA et al. (2012). A ceramide-centric view of insulin resistance. *Cell Metab* 15:585. [Chavez 2012](https://doi.org/10.1016/j.cmet.2012.04.002)
- Cusi K et al. (2000). Insulin resistance differentially affects the PI 3-kinase- and MAP kinase-mediated signaling in human muscle. *J Clin Invest* 105:311. [Cusi 2000](https://doi.org/10.1172/JCI7535)
- Goodpaster BH et al. (2001). Skeletal muscle lipid content and insulin resistance: evidence for a paradox in endurance-trained athletes. *J Clin Endocrinol Metab* 86:5755. [Goodpaster 2001](https://doi.org/10.1210/jcem.86.12.8075)
- Lean ME et al. (2018). Primary care-led weight management for remission of type 2 diabetes (DiRECT): an open-label, cluster-randomised trial. *Lancet* 391:541. [Lean 2018](https://doi.org/10.1016/S0140-6736%2817%2933102-1)
- Lee YS et al. (2006). Berberine, a natural plant product, activates AMP-activated protein kinase with beneficial metabolic effects in diabetic and insulin-resistant states. *Diabetes* 55:2256. [Lee 2006](https://doi.org/10.2337/db06-0006)
- Li Y et al. (2004). Protein kinase C Theta inhibits insulin signaling by phosphorylating IRS1 at Ser(1101). *J Biol Chem* 279:45304. [Li 2004](https://doi.org/10.1074/jbc.C400186200)
- Petersen KF et al. (2005). Reversal of nonalcoholic hepatic steatosis, hepatic insulin resistance, and hyperglycemia by moderate weight reduction in patients with type 2 diabetes. *Diabetes* 54:603. [Petersen 2005](https://doi.org/10.2337/diabetes.54.3.603)
- Petersen KF et al. (2007). The role of skeletal muscle insulin resistance in the pathogenesis of the metabolic syndrome. *Proc Natl Acad Sci U S A* 104:12587. [Petersen 2007](https://doi.org/10.1073/pnas.0705408104)
- Petersen MC et al. (2016). Insulin receptor Thr1160 phosphorylation mediates lipid-induced hepatic insulin resistance. *J Clin Invest* 126:4361. [Petersen 2016](https://doi.org/10.1172/JCI86013)
- Sarbassov DD et al. (2005). Phosphorylation and regulation of Akt/PKB by the rictor-mTOR complex. *Science* 307:1098. [Sarbassov 2005](https://doi.org/10.1126/science.1106148)
- Szendroedi J et al. (2014). Role of diacylglycerol activation of PKCθ in lipid-induced muscle insulin resistance in humans. *Proc Natl Acad Sci U S A* 111:9597. [Szendroedi 2014](https://doi.org/10.1073/pnas.1409229111)
