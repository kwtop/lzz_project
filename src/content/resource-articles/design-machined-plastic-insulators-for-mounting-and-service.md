---
sourceId: "G30-A2"
category: "technical-guides"
slug: "design-machined-plastic-insulators-for-mounting-and-service"
title: "Design machined plastic insulators for mounting and service"
seoTitle: "Design Plastic Insulators for Mounting and Service"
description: "Specify grade, fillers, heat, moisture, barriers, clamping and cleaning for machined insulators. Check critical dimensions in the installed condition."
published: "2026-12-14"
image: {"src": "/media/guide-industrial-20261228/insulator-1200.webp", "width": 1200, "height": 900, "srcset": "/media/guide-industrial-20261228/insulator-480.webp 480w, /media/guide-industrial-20261228/insulator-800.webp 800w, /media/guide-industrial-20261228/insulator-1200.webp 1200w", "alt": "Slotted polymer disc with a raised hub and groups of holes around the rim", "origin": "image-reference", "id": "g30-a2-cover", "caption": "The slots and mounting holes show the geometry of this part. Electrical acceptance depends on the specified material and the installed assembly."}
sources: ["https://www.ensingerplastics.com/en-gb/shapes/tecaflon-ptfe-natural", "https://www.ensingerplastics.com/en-us/shapes/peek-tecapeek-natural", "https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/", "https://store.astm.org/standards/d570", "https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/", "https://webstore.iec.ch/en/publication/59671", "https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-machined-non-metallic-components-insulating-parts/"]
---

## Quick Answer

Choose an electrical insulating plastic by exact grade and stock form, then check it with the actual conductors, washers and fasteners installed. Keep the material you've already approved for that assembly. If loads, heat or a stock change force a substitution, compare the new grade's electrical and mechanical data and verify it in the equipment. Measure the shortest air and surface paths between conductive edges, not between hole centers. Your drawing should also give the minimum solid wall, the protected edges and the required condition after cleaning. Where tightening, heat or moisture changes the fit, check the critical paths in that installed condition.

## Which plastic grade and filler should you specify?

For an existing assembly, your drawing's approved grade and stock form are the default. If you're choosing an electrical insulating plastic for a new barrier, start with an unfilled grade that can hold its shape and meet the electrical requirements in service. A block that also locates a terminal or carries clamp load needs data for that job too. A good dielectric result on a coupon doesn't show how much the block will compress under a hot washer.

Ensinger reports a dielectric strength of 80 kV/mm for a 0.125 mm specimen of its unfilled [TECAFLON PTFE natural](https://www.ensingerplastics.com/en-gb/shapes/tecaflon-ptfe-natural) tested in air under ASTM D149. For its unfilled PEEK grade, the [TECAPEEK natural data](https://www.ensingerplastics.com/en-us/shapes/peek-tecapeek-natural) give 630 V/mil on a 0.1-inch specimen under IEC 60243-1. The methods and thicknesses differ, so even after converting units you can't rank the two grades on those numbers alone or turn either into an assembly voltage rating.

If the unfilled grade moves too much under load, your comparison of unfilled vs filled plastic insulators should include the support geometry, not just filled stock. Glass filler can change stiffness and electrical properties, and you need to know what's left at the machined surface. A carbon-filled or dissipative grade is not an automatic substitute for the insulating version of the same resin. Your equipment engineer needs the required electrical duty, whether it's isolation or controlled dissipation, and comparable test data for the exact compounds at the relevant thickness and conditioning.

Your drawing should record the electrical insulating plastic selection: grade, filler, stock form and any orientation or thickness that mattered to qualification. A different blank can change how a thin wall behaves after machining or how a loaded support sits against its mate. Where a candidate grade is compatible with your process fluids but lacks data for the loaded geometry, use a finished trial with the specified stock, hardware and condition before approving a change. The material ID goes with that trial so you don't end up qualifying one form and ordering another.

## What heat, fluids and cleaners will reach the insulator?

The cabinet's nominal air temperature won't tell you how hot a support gets beside a busbar or heater. Your material reviewer needs to know which face gets hot, how long it stays hot and what load is on it while it heats. A short peak, a steady hot shift and a cold start aren't interchangeable. If your assembly cycles, add the cooling conditions to your plastic insulator temperature requirements so the trial represents the temperatures and loads the mount sees.

Our [material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) asks for the grade, load, temperature, moisture and chemicals together because the part has to work with all of them present. To judge plastic insulator chemical compatibility, you need to name each oil, process fluid or cleaner with its concentration, how often it reaches the part, whether it is a liquid or vapor and how long it stays there. A slot or blind hole can hold cleaning fluid or residue after the outside dries. If that exposure isn't covered by the stock data, your designer needs to decide whether a test on the finished and loaded part is required.

The check should look for what would stop the part doing its job. On a clamped spacer, that might be loss of thickness or movement of a terminal; on a thin barrier, it might be a change in position or a surface that no longer meets the electrical requirements. Your test plan needs the part and hardware IDs, the exposure and load, and the condition at each reading. A grade screening test on raw stock doesn't reproduce a machined slot wet with cleaner or a supported wall hot on one side.

The cleaner on the production line isn't necessarily the one a technician uses in the field. If your maintenance procedure allows a different solvent, rinse or drying step, include that exposure when you qualify the grade and finish. A technician should know which condition the insulator must be in before putting it back into service. If your process changes later, you need to check the new exposure against the grade data and the test that covered the assembly.

## Will moisture change the installed fit?

A close fit needs dimensional data for the actual grade and exposure. An [ASTM D570 water absorption result](https://store.astm.org/standards/d570) gives water uptake by mass, not a linear swelling allowance for a bore or barrier. It's a screening number for plastic insulator moisture absorption. If a small movement changes how a terminal seats or how two parts clear each other, you need plastic insulator dimensional stability data or a trial for the actual stock form, orientation and part condition.

The mount decides where the part is free to move. Two bolts might hold a bar at a fixed spacing while it gains moisture, and a metal housing might restrain the outside of a sleeve while its working bore changes. A dry trial on the bench won't show either change. When you select an electrical insulating plastic for a damp enclosure, check your intended mounts after the specified exposure. If your design allows a slot to take up movement, the electrical review also needs the conductor positions at the ends of that travel.

Give the receiving check and the damp service trial their own limits and measurement conditions where they differ. Our [guide to measurement conditions for machined plastics](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/) explains how temperature, exposure history, supports and even gauge force affect the reading. If an inspector is measuring a flexible rib, your drawing or inspection plan should say where to support it, how to contact it and when to take the reading. A free-state result and a mounted result should be in different rows so your receiving team doesn't reject a part against the wrong limit.

If a part comes back from a damp enclosure, note its condition and how long it has been out before conditioning or comparing it with a dry spare. A returned part that sits on a bench in a drier room may change before you get to the gauge. The part ID, stock lot, original support and time between removal and readings help your designer work out whether the difference came from machining, storage or service. For a planned trial at several humidity or temperature conditions, use the specified order and keep the readings with each state.

## Draw barriers, walls and holes around the installed hardware

The spacing check starts at the conductive edges that must be separated in the equipment. Clearance is the shortest distance through air; creepage is the shortest distance along the insulating surface. Solid insulation is the material between conductive parts, so the minimum insulator wall and barrier thickness and the properties of that construction also need to meet your design requirements. A dimension to the center of a bolt doesn't stand in for a path that starts at the edge of its washer.

The [IEC 60664-1 publication page](https://webstore.iec.ch/en/publication/59671) describes the scope for insulation coordination in low-voltage supply systems and lists Amendment 1:2025 to the 2020 edition. For equipment within scope, your product engineer sets the required clearances, creepage distances and solid insulation criteria using the governing product rules, voltage, environment and installation conditions. There is no single default spacing for every machined part in that scope. We need the drawing limits from that review to quote the part and identify the features to inspect.

The installed view needs the real screw heads, washers, inserts, lugs and clips at their allowed positions. A hole near a raised wall can leave less plastic on one side when the insulator mounting hole position sits at the edge of its tolerance. Even a permitted chamfer or radius can change the thinnest section or the route around the wall. Your drawing should tie the hole and slot locations to the actual seating faces, show the minimum finished wall in section and give an edge limit where deburring could take material from that section.

**Example:** A sketch shows 14.0 mm along one exposed surface between two conductive edges. A wider washer moves one edge 1.5 mm closer along that same path, leaving 14.0 mm − 1.5 mm = 12.5 mm there. That's the change on this sketched path, not the shortest path or a pass limit for the full assembly. Your designer still needs to check nearby hardware and the air gap with the washer installed.

A machinist can check a hole location and remaining wall on the loose part if the drawing gives an accessible datum and section. The final route might start at a tab or clip we don't receive, or change once a bolt is tightened. The assembly check uses the approved hardware and takes account of any play in the holes and slots, not just the bare plastic. Whoever owns electrical acceptance on your side decides which geometry checks and tests must be done with the machined insulator installed.

## How do clamping and service loads change the fit?

Your fit check for a loaded support starts with the specified washer and fastening method. A washer concentrates load over its contact area; a thin block over an uneven seat can bow instead of sitting flat. If that plastic insulator clamping deformation changes terminal position or barrier height, your design owner can compare a better-supported geometry or a different load-bearing area. A larger conductive washer or a rigid metal stop needs the spacing review again, even if it improves the mechanical fit.

Plastic can keep moving under a sustained clamp load after the first good reading. That movement, called creep, may change the stack height or reduce preload. Your designer needs the required time, temperature and humidity, as well as the plastic insulator load requirements in service, such as cable pull, shock or vibration. If your equipment calls for cycling, the test should state how the assembly is supported and what geometry or electrical results need to be checked at the end.

| What to put in the drawing or test plan | What to check in the actual assembly |
| --- | --- |
| Mounts and fasteners | Contact faces, orientation, washer and specified fastening condition |
| Barriers and holes | Minimum finished wall, mounting position and permitted movement |
| Loads and exposure | Clamp and service loads, temperature, exposure and duration |
| Dimensional checks | Free and installed readings at the points the drawing names |
| Electrical acceptance | Test configuration, environment and method for the finished part or equipment |

The trial needs the hardware, support and stock you mean to use, not just a fixture that grips the part at convenient points. If a reading changes after a heat or load cycle, compare the readings in the same support and measurement condition. Keep the part ID, material lot and fastener setup with both results. That gives your designer a way to distinguish a part cut to the wrong dimension from one that moved when mounted or during the test.

## Which surfaces need a finish, edge or cleaning callout?

The seat under a washer, an exposed insulating surface and an outside face with no working contact don't need the same finish. For machined insulator surface finish, your drawing should identify where texture, grooves or marks are controlled and which area the inspector should measure. If cutting exposes filler or layers, your design owner needs to decide what the finished surface must be like for contact, cleanliness and insulation.

A single instruction to break every edge doesn't define plastic insulator edge quality near a narrow barrier. A wide chamfer can cut into its minimum height or reduce a bearing face, even though the piece is easier to handle. Your drawing should name protected edges, permitted radii and the dimensions that apply after deburring. Our [non-metallic and insulating machining reference](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-machined-non-metallic-components-insulating-parts/) shows how we review edge condition and the part's function; the drawing tells us what can come off and what must stay.

Your plastic insulator cleaning requirements should say which fluids and handling are allowed, which particles or residues must be removed and how the receiver checks for them. Intersecting slots, the underside of a flange and the bottom of a hole are easiest to inspect before fasteners hide them. A note that just says “clean” leaves the shop and receiving to guess. If your product needs testing after humidity or contamination in service, the test plan should distinguish that exposure from the cleanliness required at delivery.

A ridge next to a screw can tilt the mount. If a scratch in the insulation path or a chip under a fastening face fails the drawing requirements, the inspector should note the location for your equipment engineer before anyone reworks the part. Any accepted deviation stays with the part and its lot. If handling can damage the barrier or undo the cleaning, your quote should state which surfaces are protected in transit and when receiving can open and inspect them.

If you're ready to order a sample in an electrical insulating plastic, send us the exact grade and stock form, the mounted section with real hardware and the limits that apply after fastening, finishing and cleaning. Include any inspection condition and flag electrical or service testing separately. That way we can review the features you need measured before cutting a part that fits only on the bench.

## Frequently Asked Questions

### Can filled plastic make a reliable machined insulator?

Yes, if the exact filled grade meets the electrical and mechanical requirements of the assembly in service. A glass-filled grade might help with stiffness, but the filler changes more than stiffness. Don't substitute carbon-filled or static-dissipative stock for an insulating version just because the base polymer is the same. Compare test method, thickness and conditioning for the actual grades and verify the assembly as required by the design.

### How do I specify temperature and moisture for an insulator?

Use sustained and peak temperatures at the part, not the room temperature. The service requirements should state time at each temperature and any humidity, fluid exposure and load that occur with them. Separate the temperature, conditioning and support for receiving measurements from the wet or hot state used to approve service fit. If exposure changes the part, the trial should use the specified stock and hardware in that state.

### Are creepage and clearance the same measurement?

No. Creepage is the shortest path along the insulating surface between the conductive parts. Clearance is the shortest path through air. The solid insulation between those parts has its own requirements. Use the insulating wall, mounted conductors and actual fastener edges for the review, at the positions and conditions allowed in service. The equipment requirements determine which measurements and tests must pass.

### What should I check if fasteners compress the plastic?

Installed thickness, part position and electrical spacing are the first checks. Use the actual washers, support and tightening method, and keep the loose reading separate from the reading in the mount. Under sustained load, the plastic can move after tightening, so the service check needs the specified temperature, load and duration. If a larger washer or a metal stop is proposed, include its conductive edges in the spacing review.

### What surface requirements belong on an insulating part?

Specify the working faces, protected edges and permitted finish or edge breaks, plus what must be clean and how to check it. The inspection should cover hidden slots and holes before installed hardware covers them. A finish that looks good on a visible face isn't proof that the barrier has its full height after deburring or that the fastener seats cleanly. Verify those features in the finished condition and protect them during shipping.

## Sources

- [Ensinger: TECAFLON PTFE natural](https://www.ensingerplastics.com/en-gb/shapes/tecaflon-ptfe-natural)
- [Ensinger: TECAPEEK natural](https://www.ensingerplastics.com/en-us/shapes/peek-tecapeek-natural)
- [LZZ CNC: Material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [ASTM International: ASTM D570 water absorption of plastics](https://store.astm.org/standards/d570)
- [LZZ CNC: Why machined plastic parts need defined measurement conditions](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/)
- [IEC: IEC 60664-1 insulation coordination for equipment within low-voltage supply systems](https://webstore.iec.ch/en/publication/59671)
- [LZZ Precision · Machined plastic insulators and non-metallic components](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-machined-non-metallic-components-insulating-parts/)
