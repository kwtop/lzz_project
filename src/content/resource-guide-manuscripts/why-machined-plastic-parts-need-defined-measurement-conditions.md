# Plastic machining tolerances for guides, bores and press fits

## Why did the plastic part measure differently on arrival?

A guide can pass inspection while clamped to a fixture and bind on its rail as soon as the clamps come off. Before anyone recuts it, compare how the two teams supported the guide and where they measured the gap. For plastic machining tolerances to work at both benches, the drawing needs to specify the material condition, temperature, supports and measuring method. ISO 1 sets a dimensional reference temperature of 20 °C. You still have to decide whether to check a nylon guide dry or conditioned, and which reading determines acceptance if you check it both free and installed.

## What temperature and moisture condition belong on the drawing?

The [ISO 1:2022](https://www.iso.org/standard/80702.html) reference applies to the dimensions on the drawing. A note on plastic measurement temperature should also say how to handle parts inspected at a different temperature. Record the part temperature and agree how to account for any difference from the reference, as [NIST explains for dimensional measurements](https://emtoolbox.nist.gov/Faq/Faq.asp). A room thermometer tells you little about the core of a thick block fresh off the machine or just unpacked from a cold truck.

POM, PTFE, nylon, PE and acrylic each cover a range of grades. Check the fillers, stock form and processing history before approving a substitute. [Mitsubishi Chemical Group](https://www.mcam.com/en/support/material-properties/dimensional-stability) describes how heat, moisture and internal stress affect dimensional stability. A similar value on two data sheets may tell you very little about how either material behaves in a thin wall.

For [nylon guides exposed to moisture](https://www.lzz-cnc.com/resources/technical-guides/nylon-machining-moisture-fits-and-stock/), specify whether the clearance applies in a verified dry state, as delivered, after conditioning at a stated humidity or after a defined service exposure. Delivery alone says nothing about dryness. [Ensinger’s conditioning guidance](https://www.ensingerplastics.com/en/plastic-material-selection/dimensionally-stable) explains why the material, temperature, humidity and exposure time matter. Specify the time or criterion for reaching equilibrium. “Leave overnight” gives receiving inspection no way to repeat the procedure.

Where the test specification calls for [ASTM D618](https://store.astm.org/standards/d618), identify the applicable conditioning procedure. A trial in the operating fluid at working temperature answers a separate question about service performance. Record when in the cycle to measure and who will run any wear, sealing or electrical insulation tests.

### How much can a bore grow between inspection and service?

For a part free to expand at a roughly uniform temperature, estimate the change with ΔL ≈ α × L × ΔT. Here L is the original dimension, ΔT the temperature change and α the grade’s linear expansion coefficient over that range.

**Example.** Assume α = 100 × 10⁻⁶ /°C. For a 100 mm dimension and a rise of 10 °C, the estimate is 100 × 10⁻⁶ × 100 × 10 = 0.10 mm. Over 400 mm it becomes 0.40 mm. The coefficient is hypothetical. Use data for the actual stock and direction, especially for reinforced grades.

If the bore and shaft both expand freely, subtract the shaft’s diameter change from the bore’s to estimate the change in diametral clearance. Radial clearance changes by half that amount for concentric parts. This calculation leaves out moisture uptake, creep, residual stress and temperature gradients. A metal housing restrains a pressed-in sleeve. Give the inspection diameter at the reference temperature and check running clearance in the hot assembly directly.

## How should the shop support the part?

A tight plug gauge can stretch a thin sleeve. The jaws of a caliper can squeeze it. For a go/no-go check, agree on the direction of entry and permitted force. If a representative shaft also has to slide through, record that trial separately.

| Feature | Setup to record | What can go wrong |
| --- | --- | --- |
| Thin sleeve | Support, contact force and axial measuring planes | The gauge distorts the bore |
| Wide block or open pocket | Support points and permitted restraint | Clamping pulls a bowed face flat |
| Long strip | Orientation, spacing of supports and handling | Sag changes the measured hole positions |
| Delicate working surface | Permitted contact or suitable optical method | The probe marks or indents the surface |

On [LZZ’s perforated plastic strip](https://www.lzz-cnc.com/machined-parts/gallery/precision-cnc-machining-for-complex-plastic-geometries-and-tight-tolerances/), the entire hole pattern has to line up. Locate the holes from a common end or center datum and distinguish the locating holes from those that simply clear a fastener. If the far hole misses its pin, compare the support spacing before moving the hole on the drawing.

### Will a standard guide fit the existing rail?

[Elesa’s RCG-CP roller chain guide](https://www.elesa.com/en/elesab2bstorese/conveyor-components--roller-chain-guide-type-cp--rcg-cp) has a flat running surface and a C-shaped cutout underneath for the RCG-GU mounting guide. Elesa supplies the profile in 2 m lengths and specifies a material based on ultra-high molecular weight polyethylene (UHMW-PE). If the line already uses that mount, check the catalog section and chain clearance first.

[LZZ’s straight and curved PE guide strips](https://www.lzz-cnc.com/machined-parts/machining-examples/custom-plastic-parts-ptfe-pom-pe-acrylic/) illustrate the drawing details needed when the path bends or the mount requires a different section. Give us the exact PE grade, cross section, mounting points and curve. To check a flexible guide, specify where to support it and measure the running face from the mounting datum along the bend. The photos alone establish neither the same polymer grade nor interchangeability with the Elesa profile.

## Should you machine, mold or 3D print the part?

An adjustable stop has to clear a metal housing, but the mounting holes may move after the first trial. The choice between plastic machining and injection molding depends on what you need to learn from that trial. Machining commercial stock lets you try the intended grade and revise the holes without changing a mold. For [CNC plastic parts](https://www.lzz-cnc.com/capabilities/plastic-machined-parts/), we check stock size, grade availability and orientation against the dimensions that control the fit.

Once the design settles, compare the cost of tooling, sampling and qualification against expected volume. A machined sample can demonstrate attachment and service access. The mold designer still has to allow for draft, ribs, gates and shrinkage, then check weld lines and warpage. Carry the functional requirements into the molding drawing and track both revisions in the acceptance plan.

A closed passage can settle the choice between machining and 3D printing. A cutter needs access, which can mean splitting the part for assembly. Printing may keep it in one piece. [NIST describes several additive processes](https://www.nist.gov/additive-manufacturing/research-areas/technologies). Record the process, material, build direction and finishing on a representative specimen before using a printed fixture to judge a load or press fit.

When comparing machined and 3D printed plastic parts, include the cost of finishing. A printed housing may still need machined datum faces, insert holes and a finished seal land. Include the fixtures and inspection for those operations when comparing prices at the same quantity and under the same service test.

### When does a turned part need milling?

Plastic CNC turning suits a spacer whose bore, outside diameter and end faces share a common axis of rotation. Plastic CNC milling suits a guide block, slotted plate or enclosure face. For wrench flats or a keyway on a turned blank, the second setup has to locate the part from the working bore or pilot. Our [CNC process selection guide](https://www.lzz-cnc.com/resources/technical-guides/cnc-process-selection/) covers that choice.

A clamp can straighten a thin pocket wall during cutting. Once released, the wall springs back. Put tight limits on the rail gap, locating bore and surfaces that set alignment or preload. Leave generous clearance features at general tolerance. On a stepped bore with three diameters, mark each measuring plane in section and identify any datum that disappears at assembly.

## How much plastic should surround a threaded insert?

For heat-set inserts and ultrasonic inserts in compatible thermoplastics, start with the drawing for the chosen series. [SPIROL’s hole design guide](https://ca.spirol.com/assets/files/ins-wp-how-to-design-the-proper-hole-for-heat-ultrasonic-inserts-ca.pdf#page=2) suggests a boss outside diameter of two to three times the insert diameter and a minimum hole depth equal to the insert length plus two thread pitches. Check the hole diameter again whenever the glass or mineral filler content changes.

**Example.** With a 6 mm insert body, the starting boss diameter is 12 to 18 mm. That dimension spans the whole boss. To find the wall on one side of a concentric hole, subtract the hole diameter from the boss diameter and halve the difference. A slot can cut into that ring. Show the shortest remaining distance from the hole to the slot in section. The minimum wall thickness for this plastic part depends on the insert series, installation support and load. If the wall is too thin, move the hole or change the fastening arrangement before machining.

A removable instrument cover flexes each time someone tightens the screws. An identification tag puts far less demand on the joint. For threaded inserts in plastic parts, specify screw size, usable engagement, mating hardware, tightening torque and any required pullout load. Choose the insert style with the polymer and installation method in mind. A press-in or self-tapping insert needs its own hole preparation.

Before installation, measure hole diameter and usable depth. Afterward, check the insert face position, tilt, thread engagement and any bulge that interferes with the cover. A screw that bottoms in a blind hole can push the insert back out. If retention matters, specify a pullout test and record the stock, insert lot, installation conditions, support and test fixture. A hole inspection alone cannot establish pullout strength.

## Where does surface finish affect the fit?

A raised tool mark across a wear plate can catch the rail. The same mark hidden under a cover may be harmless. Put the machined plastic surface finish requirement on the actual sliding or sealing band. Mark where the instrument should travel, in which direction and how much room the probe has. A reading beside the ridge can miss the defect entirely.

A reference sample helps settle which marks are acceptable on a visible panel. For a low-friction guide, run a sample of the specified grade and finish against the actual rail under mounting load. Agree on a limit for sliding force if that is how the assembly will be judged.

Show the edge break at holes, slots and seal seats, and flag any lip that must stay sharp. For burr removal inside a plastic part, agree how to inspect hidden edges. A rigid tool can score a soft seat and a cloth can leave fibers in a groove. Mark critical cleaning areas, allowed or prohibited fluids, inspection method and packing protection.

The [material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) can help identify dimensions to verify after polishing or texturing. Record checks on inaccessible recesses before assembly. On an acrylic cover, include appearance and edge handling alongside the mounting dimensions.

## How does a deep pocket affect a plastic press fit?

In plastic pocket machining, removing most of the stock from one side can release stress in a rod or plate. A bore beside the pocket may go out of round when the clamps come off. Send a section through the thinnest wall showing the insertion face, nearby slots and any curved edge. Check the bore at several depths and angles, including the direction toward the pocket.

[Ensinger’s technical FAQ](https://www.ensingerplastics.com/en-us/faq) recommends stress-relieved stock for precision work and discusses intermediate annealing after heavy cuts. After heating above the glass transition temperature and cooling again, Ensinger reports post-shrinkage of up to about 1.0–2.5% for semicrystalline thermoplastics and about 0.3–0.7% for amorphous grades. Asymmetric parts are particularly prone to warping. These figures describe a thermal history and cannot predict the machining allowance for a particular bore.

Ask the shop how it tracks stock condition and blank orientation. Depending on the grade and geometry, the shop may rough the pocket, let the blank stabilize or use an [intermediate anneal](https://www.ensingerplastics.com/en-us/injection-molding/blog/how-annealing-improves-machinability) recommended by the stock producer, then finish from stable datums. Residual stress can also relax in storage or in a hot machine. Check the fit at operating temperature even if the part passed at 20 °C.

For plastic press fit design, use the limiting diameters of both parts in the agreed assembly condition. The smallest shaft minus the largest bore gives minimum diametral interference. The largest shaft minus the smallest bore gives the maximum. A negative minimum means some combinations can have clearance. Specify the installation method, assembly temperature and operating range.

For the pilot lot, pair each measured pin or sleeve with its housing and keep the part IDs. Record insertion force or travel where required. A thin wall can flex during insertion and a sleeve’s working bore can close up. Check that bore or the actual shaft movement after pressing. If the assembly binds, the results help you decide whether to thicken the wall, move the pocket, relax a nonworking dimension or change the retention method.

## What should receiving inspection repeat?

An in-process reading on a clamped part documents the cut. If the drawing calls for acceptance after conditioning, report the conditioned result separately. For [custom machined plastic parts](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-machined-plastic-parts-manufacturer/), keep the approved first piece, setup and open issues together as described in the [prototype approval checklist](https://www.lzz-cnc.com/resources/ordering/machined-prototype-approval-checklist/).

| Inspection item | What to record |
| --- | --- |
| Material | Exact grade, fillers, stock form, batch and traceability documents |
| Condition | Part temperature, relevant humidity, exposure history and equilibrium criterion |
| Support | Free state, support points or mating fixture, orientation and restraint |
| Method | Instrument, contact or scan, force, measurement section and repeats |
| Acceptance | Drawing revision, sampling plan, readings, limits and approved deviations |

A drawing note for a sleeve might read “Inspect the bore before assembly at 20 °C after conditioning per the material specification. Support the lower end face without clamping. Measure at the planes marked in section.” Add the governing specification, instrument and force limit for the actual sleeve.

If readings disagree, pick the same bore section or pair of holes on the same part. Compare unpacking and storage records, reproduce the supports and repeat the measurement with the agreed instrument and force. Keep both setups on record if the discrepancy persists. Check the instrument and material response before authorizing a recut, substitution or tolerance change.

For a quote from our [Hangzhou workshop](https://www.lzz-cnc.com/factory/#workshop), send the model, [dimensioned drawing](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/), grade, quantity and mating requirements. Include sections through the insert bosses and pockets, the measurement condition for each critical feature and any service tests you need.

## Frequently asked questions

### Can I request quotes for both machining and injection molding?

Yes. Give both suppliers the same quantities, functional surfaces and fit requirements. Ask each to identify process-specific changes, then release a drawing and acceptance method for each version. Include tooling, sampling, shrinkage allowances and secondary operations in the molding quote. The machining quote should identify the stock grade, form and inspection conditions.

### Should a plastic bushing be turned or milled?

Turning usually covers the bore, outside diameter and end faces. Add milling for flats, cross holes or asymmetric reliefs. Show how each feature relates to the working axis. If the bushing presses into a housing, specify separate limits or functional tests for the bore before and after installation.

### Can I reuse the insert hole size when changing to glass-filled plastic?

Check the insert series and filler content first. SPIROL gives specific adjustments for filled grades. Review the remaining wall and installation method, then verify seating and usable thread engagement in an actual part. If retention is critical, run the agreed pullout test with the specified stock and insert lot.

### Is 20 °C enough information to inspect a plastic part?

No. ISO 1 defines the reference temperature. A nylon bore can still change size with moisture, and the measuring force can distort a thin wall. Specify the material condition, supports and method. Mark the inspection zone for any texture limit and give a separate running clearance if the part works hot.

### Where should I measure a press fit beside a deep pocket?

Start at the section where the wall is thinnest. Compare readings across that wall with readings in other directions and at other depths. Check the free bore under the specified support and gauge force, then verify the working fit after installation. Include the mating diameter and assembly temperature in the record.

## Sources

- [LZZ Precision — Plastic CNC machining capabilities](https://www.lzz-cnc.com/capabilities/plastic-machined-parts/)
- [NIST — Additive manufacturing technologies](https://www.nist.gov/additive-manufacturing/research-areas/technologies)
- [LZZ Precision — CNC process selection](https://www.lzz-cnc.com/resources/technical-guides/cnc-process-selection/)
- [SPIROL — Hole design for heat and ultrasonic inserts](https://ca.spirol.com/assets/files/ins-wp-how-to-design-the-proper-hole-for-heat-ultrasonic-inserts-ca.pdf#page=2)
- [ISO 1:2022 — Standard reference temperature](https://www.iso.org/standard/80702.html)
- [ASTM D618 — Conditioning plastics for testing](https://store.astm.org/standards/d618)
- [Ensinger — Machinable plastics FAQ](https://www.ensingerplastics.com/en-us/faq)
- [NIST — Engineering Metrology Toolbox](https://emtoolbox.nist.gov/Faq/Faq.asp)
- [Ensinger — Dimensional stability and conditioning](https://www.ensingerplastics.com/en/plastic-material-selection/dimensionally-stable)
- [Mitsubishi Chemical Group — Dimensional stability of engineering plastics](https://www.mcam.com/en/support/material-properties/dimensional-stability)
- [Ensinger — Annealing and machinability](https://www.ensingerplastics.com/en-us/injection-molding/blog/how-annealing-improves-machinability)
- [Elesa — RCG-CP roller chain guide](https://www.elesa.com/en/elesab2bstorese/conveyor-components--roller-chain-guide-type-cp--rcg-cp)
- [LZZ Precision — Straight and curved PE guide strips](https://www.lzz-cnc.com/machined-parts/machining-examples/custom-plastic-parts-ptfe-pom-pe-acrylic/)
- [LZZ Precision — Machined plastic strips with repeated holes](https://www.lzz-cnc.com/machined-parts/gallery/precision-cnc-machining-for-complex-plastic-geometries-and-tight-tolerances/)
- [LZZ Precision — Nylon machining and moisture](https://www.lzz-cnc.com/resources/technical-guides/nylon-machining-moisture-fits-and-stock/)
- [LZZ Precision — Material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [LZZ Precision — Custom machined plastic parts](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-machined-plastic-parts-manufacturer/)
- [LZZ Precision — Prototype approval checklist](https://www.lzz-cnc.com/resources/ordering/machined-prototype-approval-checklist/)
- [LZZ Precision — Hangzhou workshop](https://www.lzz-cnc.com/factory/#workshop)
- [LZZ Precision — CNC drawings, datums and tolerances](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
