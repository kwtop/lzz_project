---
sourceId: "G16-A2"
category: "technical-guides"
slug: "acetal-machining-press-fits-and-stock-selection"
title: "Design machined acetal parts for press fits and working surfaces"
seoTitle: "Acetal Machining, Stock Selection and Press Fits"
description: "Compare POM-C and POM-H stock, calculate a sleeve’s press-fit range, and specify inspection, thread engagement and burr limits for machined acetal parts."
published: "2026-12-08"
image: {"src": "/media/guide-industrial-20261228/acetal-gear-1200.webp", "width": 1200, "height": 900, "srcset": "/media/guide-industrial-20261228/acetal-gear-480.webp 480w, /media/guide-industrial-20261228/acetal-gear-800.webp 800w, /media/guide-industrial-20261228/acetal-gear-1200.webp 1200w", "alt": "Close view of the hub bore and straight teeth of a POM gear", "origin": "image-reference", "id": "g16-a2-cover", "caption": "The hub bore is a working surface on this POM gear. Specify its fit and measurement condition separately from the tooth geometry."}
sources: ["https://www.ensingerplastics.com/en-us/shapes/acetal-tecaform-ah-natural","https://www.ensingerplastics.com/en-us/shapes/high-strength-acetal-tecaform-ad-hm-natural","https://www.delrin.com/discover-how-to-select-the-ideal-grade-of-delrin-for-your-engineering-components/","https://www.iso.org/standard/80702.html"]
---

## Quick Answer

Start with the exact POM stock and the assembly that will receive the part. Specify the grade and reference temperature on the drawing (20 °C under ISO 1). For each fitted diameter, say whether to measure the part in its free state or after installation. Work out a press fit from the limits of both the sleeve and the housing, then measure the bore after pressing if it controls motion. A thread in a slim boss needs real engagement and wall for the production screw and load. If machining opens the blank's centerline, check that stock and surface for porosity: low-porosity claims apply to named products, not to acetal in general.

## POM-C, POM-H or Delrin: what goes on the drawing?

Your drawing names the exact grade and stock form, not just "acetal". Polyoxymethylene, usually shortened to POM or called acetal, includes copolymer (POM-C) and homopolymer (POM-H) products, and Delrin is a brand covering a range of homopolymer materials ([Delrin product reference](https://www.delrin.com/discover-how-to-select-the-ideal-grade-of-delrin-for-your-engineering-components/)). Once you buy bar or plate, you are comparing real products, and in POM-C vs POM-H machining the comparison that counts is how a bore, slide or seal will expose their working surfaces.

If your drawing says acetal but the application depends on one stock, add the full trade grade, the approved source, the color or formulation where it affects the part, and any restriction on shape. We buy to that name and tie the supplied bar to the job. A thermal or mechanical comparison made on one grade applies to that grade and nothing else.

Named products give you something concrete to specify. Ensinger describes TECAFORM AH natural as an unfilled, porosity-free POM-C, and TECAFORM AD HM natural as a POM-H stock made from Delrin 100-series resin with lower porosity than its standard TECAFORM AD natural ([Ensinger AH natural](https://www.ensingerplastics.com/en-us/shapes/acetal-tecaform-ah-natural) and [AD HM natural](https://www.ensingerplastics.com/en-us/shapes/high-strength-acetal-tecaform-ad-hm-natural)). Those are claims about those semi-finished products. If a sleeve bore, valve seat or machined channel will expose the center of the blank, check the actual blank and finished section before assuming another stock behaves the same.

If you are weighing Delrin vs acetal copolymer, the same two pages also show how far two acetals can sit apart. Flexural modulus is 400,000 psi for AH natural and 510,000 psi for AD HM natural, both at 73 °F to ASTM D 790, so the homopolymer stock is about 27.5% stiffer in that test (510,000 ÷ 400,000 = 1.275). Densities are 1.41 and 1.43 g/cm³. Compare figures only when the test method and temperature match, as they do here; a datasheet value without a stated condition can't support a fit decision.

When you settle POM C vs POM H machining for a specific part, match the properties to the job it does. A loaded sliding shoe needs a balance of stiffness, friction and creep. A retainer next to a wet process needs data at its real temperature and chemical exposure. Some homopolymer grades lead on mechanical properties, and both families have specialized grades. Where the data leaves you in doubt, a representative check on the finished geometry settles it, and a change of finish, counterface or stock form means repeating that check.

The approval travels with the drawing. A material note either allows grades that have been reviewed or names the producer and form for a traceable supply chain. If a stock carries a published bearing modification, check its chemical compatibility and finish as well as the property that prompted the choice. Purchasing and inspection read the same substitution rule, so the prototype, the production run and the repeat order all use the same material.

## What temperature and support do acetal machining tolerances assume?

ISO 1 sets 20 °C as the standard reference temperature for geometrical and dimensional properties ([ISO 1 reference temperature](https://www.iso.org/standard/80702.html)). Calling up that reference fixes the acetal measurement temperature but still leaves conditioning and handling for you to define. Your inspectors need the reference temperature or correction method, the support scheme, and a time or rule for a stable reading. On a flexible flange, your drawing says whether the shape is recorded free or held in the geometry the assembly uses.

Before you tighten acetal machining tolerances on a long part, compare the band with the movement you expect during measurement and in use. If a few degrees of difference between our inspection room and your receiving bench moves the part more than the tolerance, the two reports will disagree even though nothing is wrong with the part.

Agree which instruments can read each feature at its plane. On a sleeve with a counterbore and a narrow lower section, give each critical diameter a distance from the seating face. A high-force contact probe can squeeze a thin ring, and a vision system needs a clean edge at the inspected section. A test plug used at a specified support, force and insertion depth gives a pass or fail that both sides can repeat.

A guide with pockets behind the sliding face relaxes into one shape when it comes out of the vise and takes another when it is bolted down. Tell the machinist what your part rests on and mark where free-state and assembled tolerances apply. If the assembly test tightens a row of screws, give the fixture and the fastening condition; an inspector can't recreate that from a flatness value.

Record dimensions at the stages that can change them: after final machining, after any specified cleaning, and after pressing or fastening. Carry the part ID through every reading with its temperature, condition and drawing revision. A part that arrives from a colder or warmer hold needs time to settle before receiving compares it with our report ([LZZ guide to measuring machined plastics](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/)). We agree conditioning, temperature, support, methods and records with you before production, so both reports use the same state.

## Can a thin acetal wall carry a tapped thread?

Yes, acetal threaded holes work for light and occasional duty if the section shows enough engagement and wall. For a loaded or vibrating joint, plan an insert or a through screw and nut. Start from a section through the hole and the nearest free edge, showing full-thread depth, real screw engagement, the nearest slot and end clearance. A thin wall holding a sensor cover that is opened twice a year sees nothing like the demand on a loaded fastener in a vibrating fixture. Send your supplier the tightening torque, applied load, heat and expected removal cycles where you know them.

Decide which member carries the repeated screw load. A through screw and nut spreads it over more material when you can reach the back of the part. An insert needs its own installation space, hole size, support and material compatibility, and it goes into the inspection plan after installation, with a check of the local wall for movement or cracking. A cut thread suits a simple joint with enough engagement. In acetal thin wall machining, blind holes also limit how far the cutter reaches, so we check hole depth and the wall needed to carry assembly loads at inserts when we review the drawing ([our notes on walls and inserts](https://www.lzz-cnc.com/capabilities/plastic-machined-parts/)).

A blind drilled hole can hold the nominal thread length and still bottom the screw before the clamped face seats. Show the unthreaded drill point if its depth counts, and the contact between screw head, washer and part on the assembly drawing. State whether acceptance is a thread gauge, a usable-depth check, a real fastener fit or an assembled torque test. Where threads break into a pocket or cross-hole, set a burr and cleaning criterion for the area nobody can see after assembly.

Test the thread with the production screw and its actual engagement. A shallow boss can crack or strip even when a test with a shorter screw looked fine. Trial parts come from the controlled stock, the production washer keeps the load path real, and the report records the test temperature and any loosening, movement or damage after the required cycles. If the test moves a hole or the boss, revise every affected view together: a small shift in hole center can leave a sliver of material at a corner when worst-case limits stack.

## How much interference does an acetal press fit need?

There is no single acetal press fit allowance; the interference comes from the fit limits of both parts in a stated condition. A shaft and a polymer bore each vary across their limits. For a sleeve pressed into a housing, start with the housing bore and sleeve outside diameter, then look at what happens to the sleeve's working bore. Any positive free-state interference means the parts conflict before installation, so the assembly needs a check of the force and deformation it can take and proof that the fit holds after service.

**Example:** a sleeve's free outside diameter is 25.040 to 25.060 mm and its housing bore is 25.000 to 25.025 mm, both in the same defined condition. Minimum diametral interference is 25.040 − 25.025 = 0.015 mm; maximum is 25.060 − 25.000 = 0.060 mm, four times the minimum. On a 25 mm diameter that is 0.06% to 0.24%. These are geometric inputs to a review of wall thickness, temperature, assembly method and load, not an approval. Measure the working bore after the sleeve is in the housing before you accept its running clearance.

Temperature, time and clamping all change the fit, and each one tests acetal dimensional stability in your assembly. With the sleeve between metal members, compare both materials across the service range using stock data in the relevant direction, and check after dwell or repeated cycles where creep is possible. If friction from the available fit won't hold in service, add a mechanical retention feature. Shoulders and stops let you measure installation depth and permitted movement.

Your sleeve needs a sensible lead-in and surface condition, plus an agreed press tool or fixture, orientation and the face that takes the installation load. Show which edges can be broken without shortening the working length. Tight tolerances on the sleeve mean little if your press tool cocks it on the way in. On reorders, keep the critical mating sizes and installed measurements from the first good build; when the stock form changes, they show which checks to repeat.

## What finish and burr limits should the drawing set?

Name the surface's job before you put a roughness number on the acetal part surface finish. A visible stripe outside the contact area may be fine, while a small ridge across a sliding contact changes how the part moves. Your controlled drawing gives the contact band, the finish direction where it counts, the texture method and any limit on breaks, scratches or tears, and it marks sealing, sliding, cosmetic and locating surfaces separately. A profile reading only means something when it is taken across the working band.

Edges and acetal machining burrs need the same treatment. State where a lead-in guides a sleeve or screw, the limit around a sealing land and the edge profile at a locating shoulder, and list the inside intersections where a retained burr could break loose. In a drilled passage, the leading hole can look clean while the cross-hole leaves a sliver on the side that touches a seal. Agree the inspection method and the stage it happens at, and have thin or prominent edges protected through packing and unpacking.

| Location | Requirement to place on the drawing or inspection plan |
| --- | --- |
| Sliding band | Identified location, surface criteria and mate for any functional check |
| Pilot and hole entry | Controlled lead-in or permitted edge break |
| Hidden intersections | Burr and loose chip criterion, with agreed access and method |
| Seal and seating bands | Specified texture inspection zone and permitted surface damage |
| Packed parts | Handling condition, protection for faces and an identifiable lot |

Where local finishing changes the geometry, the inspector needs to know which readings come after it; a polish pass can change a small feature or radius, so the drawing shows the final condition. If you approve by visual sample, write down its finish, light and viewing distance. Agree what your equipment and ours can measure, especially inside features, before you approve the first piece ([LZZ machined plastic service and inspection scope](https://www.lzz-cnc.com/capabilities/plastic-machined-parts/)). We inspect dimensions by CMM, which reaches open faces and bores well but not a burr hidden at a blind cross-hole.

When [ordering acetal wear parts](/resources/ordering/order-machined-acetal-wear-parts/), mark the sliding surface on the drawing. A tool mark that is harmless on the back can matter on the loaded face.

## Does centerline porosity in acetal stock affect the part?

Only if your finished part cuts into it where it matters. With some stock shapes and grades, acetal stock centerline porosity is more often detectable than with others. Your section view shows the finished part inside the proposed blank: on a rod, which bores or faces reach the center; on a plate, which recesses reach the layer the producer flags. Your supplier should say how it characterizes its stock and which inspection backs an appearance, seal or fluid requirement, and evidence from one grade or section size stays tied to that grade and size.

On a valve body, a section through the intersecting drilled hole shows where acceptable material ends and the pressure-wetted surface begins. A void outside the wetted area may be acceptable where the same void at that intersection is not. If a leak test is specified, name the finished ports and isolated volume it covers and record the test pressure, medium and duration. An unexpected connected void goes to the design owner before any more finishing.

Your order identifies where voids, open defects or discontinuities are unacceptable and what size the method can detect. A cross-drilled passage or continuous sealing band can cut through a region nobody saw at first inspection, and a visual check of an outside face says nothing about a deep cut. Where interior integrity counts, specify a viewing plane or a suitable test, and agree what a representative specimen proves and when a batch needs piece-by-piece inspection.

If you need another profile, ask the stock producer about it. A tube can put the original center outside the finished wall, and a different qualified grade, such as the lower-porosity AD HM stock above, may have different internal quality. Taking the blank in another orientation or removing more material changes the stock allowance and possibly the properties you evaluated, so take that proposal to the designer while the key features can still move.

Record the approved stock description and the acetal stock condition you accepted on first-piece and repeat records, with a section photo or test result where the job calls for it and a note of where the cut passed relative to the original shape. If we find an internal defect, you disposition that lot rather than rewriting the drawing for every future material.

If you send us the section through the blank, the grade and the fit limits with your RFQ, we check hole depths, remaining walls and where the stock centerline falls before we quote.

## Frequently Asked Questions

### Is a POM-C stock interchangeable with the Delrin on my drawing?

No, not automatically. Delrin is a brand of POM-H, while acetal covers both POM-H and POM-C, and the two differ in stiffness, creep and centerline quality. On Ensinger's data, its POM-H AD HM stock has a flexural modulus of 510,000 psi against 400,000 psi for AH natural POM-C, both at 73 °F. Replacing a specified Delrin grade needs an approved comparison of the actual grades, stock forms and application before machining.

### What temperature do acetal dimensions refer to?

20 °C under ISO 1, unless the drawing states otherwise. The accepted reading also needs the agreed support and material condition, so record the actual measurement temperature, stabilization time and support with each result. If you accept a working fit in a warm or loaded assembly, add a separate check in that state. Receiving should use the same reference and support as the shop, or the two reports can't be compared.

### Can acetal accept a cut thread in a slim boss?

Yes, for light loads, once usable engagement, the nearest wall, screw length and load have been checked. A shallow seat can bottom the screw before it engages properly. Your supplier needs a section through the hole and the inspection method. For demanding or repeated loads, use an insert or a through screw and nut, and test the installed joint with the production screw.

### How much interference should a press-fit acetal sleeve use?

There is no single figure; it comes from the two mating diameters at stated conditions. In our example, a 25.040–25.060 mm sleeve in a 25.000–25.025 mm bore gives 0.015 to 0.060 mm. Check allowable compression, temperature, assembly route and load on the actual grade, and measure the bore after installation, because the free-state size says nothing about the running clearance.

### What surface should an inspector check on a machined acetal slide?

The contact band first, then the lead-in and any hidden edges that can hold loose burrs. Set texture and damage limits for those zones and say how a narrow region is measured. Where friction or wear is part of acceptance, add a defined test with the released counterpart, load path, speed and temperature, and record those conditions in the report.

## Sources

- [Delrin: How to select the ideal grade of Delrin for your engineering components](https://www.delrin.com/discover-how-to-select-the-ideal-grade-of-delrin-for-your-engineering-components/)
- [Ensinger: TECAFORM AH natural acetal](https://www.ensingerplastics.com/en-us/shapes/acetal-tecaform-ah-natural)
- [Ensinger: TECAFORM AD HM natural high-strength acetal](https://www.ensingerplastics.com/en-us/shapes/high-strength-acetal-tecaform-ad-hm-natural)
- [ISO: ISO 1 standard reference temperature](https://www.iso.org/standard/80702.html)
- [LZZ CNC: Why machined plastic parts need defined measurement conditions](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/)
- [LZZ CNC: Acetal and plastic machining](https://www.lzz-cnc.com/capabilities/plastic-machined-parts/)
