---
sourceId: "G14-A2"
category: "technical-guides"
slug: "peek-machining-grades-tolerances-and-finish"
title: "PEEK machining grades, tolerances and finished surfaces"
seoTitle: "PEEK Machining Grades, Tolerances and Surface Finish"
description: "Compare unfilled, glass-filled and carbon-filled PEEK for machined parts. Specify tolerances, stress relief, thin-wall threads, finish and cleanliness."
published: "2026-12-02"
image: {"src": "/media/guide-industrial-20261228/peek-plates-1200.webp", "width": 1200, "height": 900, "srcset": "/media/guide-industrial-20261228/peek-plates-480.webp 480w, /media/guide-industrial-20261228/peek-plates-800.webp 800w, /media/guide-industrial-20261228/peek-plates-1200.webp 1200w", "alt": "Narrow parallel slots in the raised face of a PEEK plate", "origin": "image-reference", "id": "g14-a2-cover", "caption": "On a slotted plate, specify the width of each opening and the minimum wall left between slots."}
sources: ["https://www.ensingerplastics.com/en-gb/shapes/tecapeek-gf30-natural", "https://www.ensingerplastics.com/en/faq", "https://www.victrex.com/-/media/downloads/datasheets/victrex_tds_450ca30.pdf", "https://www.victrex.com/en/products/polymers/peek-polymers/450g"]
---

## Quick Answer

Set PEEK machining tolerances for the exact grade and for the state the part is measured in: free, on a fixture or installed. Unfilled PEEK is the default for sliding contact; a 30% glass-filled grade is stiffer under static load but can abrade a mating rail. Carbon-filled grades can't be assumed to insulate: Victrex lists 1.0E+5 ohm·cm volume resistivity for its 450CA30. Check whether the stock was supplied stress-annealed before adding a heat step, and measure critical features after the last operation that can move them. Put burr, finish and cleaning limits on the faces that slide, locate or seal.

## Should you use unfilled or glass-filled PEEK?

Start from the force path through your part. A bolted spacer holding a reference plane sees compression, long-term preload and heat. A guide shoe sees sliding contact, and a snap feature depends on how far its section can bend. Unfilled PEEK machining and glass-filled PEEK machining give you parts that answer those loads differently, and a data comparison only holds when both sets come from comparable specimens: stock or molded, direction, temperature and test method. Victrex gives its unfilled standard-viscosity 450G a tensile modulus of 4.0 GPa at 23 °C to ISO 527 ([Victrex 450G information](https://www.victrex.com/en/products/polymers/peek-polymers/450g)). That is a molded test-bar value, not the stiffness of a pocketed part cut from extruded plate.

Ensinger describes TECAPEEK GF30 natural as a 30% glass-filled PEEK for parts under high static load over long periods at high temperature. It also states that glass fibers can have a marked abrasive effect on mating surfaces, which makes GF30 less suitable for bearing or wear applications ([Ensinger TECAPEEK GF30 natural](https://www.ensingerplastics.com/en-us/shapes/peek-tecapeek-gf30-natural)). A stiffer guide shoe can simply move the wear onto your rail. When we quote glass filled PEEK machining, our default is still unfilled or a bearing grade for sliding parts and GF30 for static structural spacers. If your rail is expensive to replace, test the real pair with its material, finish and contact pressure before you approve the filled grade.

The blank's form changes the result too. Bar and extruded plate have different directions of interest, so your drawing or RFQ should show how the long or heavily loaded feature lies in the blank, and the stock producer can say whether it has directional data. A large pocket needs a blank with enough edge and face material for location and finish. If your design depends on one compound, decide now how it will be identified after machining and on repeat orders, so filled vs unfilled PEEK parts can't be mixed up.

A grade decision should record what it allows to change. One grade may meet the deflection limit in a thinner section, which then needs its own check for local screw load and the temperature gradient through the wall. Another may be kinder to the rail but need a thicker section to stay inside the clearance. Run both against the same acceptance conditions; that is also where PEEK dimensional stability under your temperature gradient shows up. When a shop asks to use a different filler or source, limit your approval to the properties and duty you reviewed.

## What does carbon fiber do to electrical isolation?

Carbon fiber goes into PEEK for stiffness or wear, and it also makes the material conductive, which matters for carbon-filled PEEK machining whenever your part sits near a circuit. The [Victrex 450CA30 technical datasheet](https://www.victrex.com/en/downloads/datasheets/victrex-peek-450ca30), for a 30% carbon-fiber grade, lists a volume resistivity of 1.0E+5 ohm·cm at 23 °C to ASTM D4496. We treat a carbon-filled part as a possible current path, not an insulator, until a test on the finished part says otherwise. For carbon filled PEEK machining, the stock converter's shape, section thickness and fiber direction also affect your finished part, and a black color says nothing about resistivity or ESD class.

Write down the electrical job your part does. An isolation spacer between two conductors needs performance at the required voltage under the expected humidity, contamination and temperature. A static-dissipative guide needs a controlled discharge path with a resistance range. Those two jobs can call for different grades and different test electrodes. Your approved electrical test names the PEEK grade, specimen direction, test conditions and acceptable resistance, and says whether it applies to a material coupon, a part in a fixture or the installed assembly. Each belongs on its own report line.

On your finished part, current can find paths a coupon never had. Contamination on a cut face, a damp interface or a metal insert close to a bracket all change the reading. An isolation trial should fix the two contact points and what they touch, and record the distances through the section and along the exposed surface. If you use a removable fastener or mounting washer in service, it goes into the trial. A cleaning or thermal cycle that can change the result means another check afterward.

Your purchase order needs the complete grade designation and the test definition. Stock sold as a bearing grade may contain carbon, other fillers or a blend, so you need its datasheet and the measured electrical values for that grade before you order. Where your customer requires a particular producer and formulation, keep the batch paperwork and list which substitutions would trigger a new review. The same paperwork supports a glass-filled or unfilled alternative when the electrical design has little margin.

## Which PEEK machining tolerances does the assembly need?

The tolerance that counts is the one that protects your fit in use, after heat or clamping has changed the free dimensions. A room-temperature reading on a dry plate tells you little about its clearance beside aluminum during heat-up. Settle the stock, working temperature, orientation and reference surfaces first; then either calculate the movement or run a controlled trial where properties vary over the range. If your machined faces must fit hot as well as at the drawing's reference state, the report gives each set of readings its own row.

**Example (assumed coefficient, for illustration):** A 40.000 mm length with a design input of 50 µm per meter per °C and a 30 °C rise grows 0.060 mm in free expansion. Direction changes the answer. On Victrex's 450CA30 datasheet, below the 143 °C glass transition, the CLTE is 5 ppm/K along the flow and 40 ppm/K as an average; over the same 40 mm and 30 °C those give 0.006 mm and 0.048 mm. Above 143 °C the average rises to 100 ppm/K. Restraint and the mating material decide the real clearance.

Shape and position limits go only where a surface needs them. If you have a short hole with a large chamfer, it can be the right diameter at one point and still have enough taper or ovality to bind a needle, so put the inspection planes on a section view. Your report should record the gauge method, temperature, support and any contact force on flexible faces. On longer runs, reporting the early and late pieces, or the sampling plan set for the program, shows trends, provided the method stays the same ([LZZ machined plastic measurement guide](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/)).

A broad part can need two results for one feature. Receiving checks the unrestrained base profile, then checks the feature again on the agreed locating pads with the released fastening condition. Name the free flange and the fitted flange separately on your drawing. If your receiving fixture taps the part into place, note the loading sequence, so the machinist can tell whether a change comes from the part, the gauge or the constraint.

If your PEEK part locates on a pin, you read the same surface twice: free at the agreed reference temperature, and in position in the approved assembly or fixture. The pair of readings shows whether the fit moved through expansion, constraint or support. Tight PEEK machining tolerances on that pin bore should come from the application's limit, not from the illustrative coefficient above.

For a [PEEK part exposed to heat or chemicals](/resources/ordering/order-custom-peek-machined-parts/), give the service condition and the inspection temperature separately. They answer different questions about the same fit.

## When does PEEK need stress relief before final machining?

Before you decide on PEEK annealing before machining, find out what condition your stock was supplied in; a catalog line for extruded rod says nothing about its thermal history. The [Ensinger guidance on machining stock polymers](https://www.ensingerplastics.com/en/faq) says dimensionally precise parts can only be made from stress-annealed semi-finished stock. It recommends an intermediate anneal for narrow tolerances, warp-prone shapes with asymmetric or narrowed sections, pockets and grooves, and fiber-reinforced grades, where fiber orientation can add to warping. That is PEEK machining stock stress at work, and your part can also move when the clamp load comes off.

Build the route around the feature you measure. In PEEK thin wall machining, an enclosure scoop with a floor much thinner than its rim can be roughed from both sides where the shape allows, finished on a stable set of supports and checked after release. If you need a thermal step, the treatment comes from the stock producer's recommendation for that grade and section, with handling and verification defined. Leave enough stock to pick up the datums again and finish after any movement. The schedule and traceability impact should be agreed before the run starts.

A short trial on a few representative pieces settles the sequence for you. Track the stock lot, blank orientation, cut allowance and readings before treatment. After roughing or a controlled treatment, measure in a comparable condition, then finish and check the same features again once the part is free and conditioned. If a wall moves mainly with the clamping method, changing support and cut distribution usually fixes more than another heat cycle.

Late dimension changes are expensive once secondary work is done. If your parts are cleaned and packed one by one, the anneal timing has to be fixed before those steps, and the material producer can say whether a test needs extra conditioning after treatment. A route sheet tied to the grade and machining sequence lets the next order reproduce an accepted process, even on different equipment.

## Can a thin PEEK wall carry a thread?

Sometimes, and a section through your joint shows when. PEEK threaded components with thin walls need that section more than most parts. Your drawing should show the minor diameter against the nearest slot, counterbore or outside wall, the length of full thread, screw-tip clearance and the depth before a blind hole bottoms. A wall that works as a guide can deform when a fastener tightens. The check covers head pressure under the washer, the working temperature and repeated access, and your housing drawing should say which member carries the load.

Your specification should name the mating fastener, the installation and, if known, the number of removal cycles. Depending on geometry, the options are a cut thread, a supported insert, a through-bolt or a captive nut. The shop also needs any limits on hardware material, electrical contact and embedded parts. Insert makers give dimensions and installation steps for their own designs. At elevated temperature, retention and load over the planned duty need checking on representative samples, with the method and acceptance kept in the engineering file.

A thread callout alone leaves several checks open. We need to know where usable engagement starts and whether a partial lead thread fits within the available depth. The drawing should give the gauge standard and depth, and whether the thread is inspected before or after cleaning or hardware installation. In narrow blind holes, chips can hide out of sight and work loose into the assembly later, so the inspection has to look for them.

A pocket wall can also shift a bore or thread position, because thin parts flex as the tool enters and recover after unclamping. Where that happens, your drawing should name the locating fixture or support. A threaded hole parallel to a thin face is verified in the same supported condition used for the mating features. If the first article must prove engagement and clamp load, pair the geometric limit with an assembly test.

## How should you specify finish, burrs and cleaning on PEEK parts?

For PEEK machined surface finish, split your part into visible, bearing and sealing zones. A sealing face needs a named texture parameter and any limit on scratch direction or steps across the path. A bearing surface needs a run against its partner when roughness and exposed fibers affect wear. A cosmetic face can rely on a viewing instruction and a reference sample. As our [LZZ plastic machining capability and finish scope](https://www.lzz-cnc.com/capabilities/plastic-machined-parts/) notes, a narrow groove with a finish requirement needs inspection access or an agreed equivalent method.

Mark the edges on your drawing where a rolled burr could scratch a seal or break loose into the assembly. For PEEK part burr control, specify edge breaks only where they can be measured without changing a functional land or inlet. Intersecting holes, blind-feature exits and short thread roots need inspection, because a cross-hole can leave a sliver reaching into the bore while the outside looks clean. On a reinforced grade, agree how exposed fibers are handled. The report records the condition after the last deburring step.

Your PEEK part cleaning requirements need a measurable basis where cleanliness affects service: the surface or volume of concern, prohibited fluids or residues, and the method and criterion for release. Controlled applications add gloves, packaging and limits on opening or moving parts during inspection. A shop set up for visual inspection may need a third-party lab for a particle or residue count, so your request should name the method; otherwise you can't compare the quotes.

| Drawing or order item | What the inspection plan needs |
| --- | --- |
| Seal or sliding face | Named band, roughness method, direction and acceptable visible damage |
| Functional edge | Defined break or protected edge with a clear burr criterion |
| Blind bore or cross-hole | Access and verification method after cleaning |
| Clean packaging | Packing material, labels, handling and the point at which acceptance applies |
| Reinforced material | Exact grade and criteria for fiber exposure at the surfaces involved |

When you send us a PEEK drawing, include the full grade, the stock condition if you know it, and which features are checked free, on a fixture or installed. We then quote the roughing, any anneal and the inspection against those conditions.

## Frequently Asked Questions

### Does glass-filled PEEK always improve a machined guide?

No. A 30% glass-filled grade such as TECAPEEK GF30 deflects less under static load, but Ensinger rates it less suitable for bearing and wear use because the fibers can abrade the mating surface. For a guide, compare the actual stock at the working temperature and orientation against the counterpart material, finish and contact pressure. Where the rail is hard to replace, test the pair at real speeds and loads before approving the change.

### Can a carbon-filled PEEK part be specified as an insulator?

Not without a test on the finished part. Victrex lists a volume resistivity of 1.0E+5 ohm·cm for its 30% carbon-fiber 450CA30, so treat carbon-filled grades as conductive until shown otherwise. If the part must isolate, give the exact grade and stock form, the required resistance, test voltage, conditions and electrode geometry. Then verify the part as installed, including inserts and machined surfaces that can change the current path.

### Is annealing a standard requirement for a close PEEK tolerance?

No, but ask the question every time. Ensinger recommends stress-annealed stock for dimensionally precise parts and an intermediate anneal for narrow tolerances, pockets, asymmetric shapes and fiber-filled grades. Check the supplied stock condition first, then judge from the movement seen on the machining route. If you add a treatment, record it, confirm movement before the final cut and measure the finished part in the drawing's inspection state.

### Can I cut a thread close to the edge of a thin PEEK part?

Sometimes, if the remaining wall carries the screw load at the working temperature and over the expected service cycles. Send a section showing the nearest wall, usable depth, mating fastener and how often it is removed. Where retention is critical, compare a cut thread with an insert or a through-bolt on representative parts, and judge the result after assembly, not from the empty hole alone.

### Should PEEK burr and cleaning requirements go on the drawing?

Yes. The drawing should name the protected surfaces, the allowed burr or edge break and any residue limit that affects service. Hidden passages and blind holes need a verification method the shop can use. Where packaging affects cleanliness, describe the condition at shipment and on receipt. Without those notes, each bidder prices a different level of finishing, inspection and handling, and the quotes can't be compared.

## Sources

- [Victrex: PEEK 450G](https://www.victrex.com/en/products/polymers/peek-polymers/450g)
- [Ensinger: TECAPEEK GF30 natural](https://www.ensingerplastics.com/en-us/shapes/peek-tecapeek-gf30-natural)
- [Victrex: 450CA30 technical datasheet](https://www.victrex.com/en/downloads/datasheets/victrex-peek-450ca30)
- [LZZ CNC: Machined plastic measurement guide](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/)
- [Ensinger: Machining stock polymers FAQ](https://www.ensingerplastics.com/en/faq)
- [LZZ CNC: Plastic machining capability](https://www.lzz-cnc.com/capabilities/plastic-machined-parts/)
