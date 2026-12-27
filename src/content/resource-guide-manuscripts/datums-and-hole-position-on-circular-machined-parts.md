# Bolt-circle dimensions, datums and hole position on machined flanges

## Quick Answer

A bolt circle diameter alone will not tell the machinist where to drill. The flange drawing also needs the number, size and spacing of the holes. If the flange fits in only one orientation, a dowel, key or port can establish the angle. Your pilot and seating face establish the working datums, and any face runout requirement needs that working axis. The selected gasket and joint determine face finish and flatness. Your fits should be right after plating or anodizing. If you split an integral hub into a separate flange, the new joint needs locating and retention details and, where it seals, its own acceptance requirements.

## What should flange bolt circle dimensions show?

The bolt circle is the circle through the hole centers. Its diameter does not tell us how many holes to make, what size they are or which one comes first. Your drawing needs the equal spacing and any start angle, or it needs to locate each hole in a nonuniform pattern and flag any omitted positions. Name the viewing side so clockwise on the drawing is clockwise on the part.

**Example: six holes on a 100 mm bolt circle.** Equal spacing gives 360° ÷ 6 = 60° between centers, at a radius of 100 ÷ 2 = 50 mm. If the first hole is 15° clockwise from the dowel direction, name the dowel reference and show which face you are viewing. Move to the opposite side and the apparent direction reverses. The example still needs hole sizes and a position tolerance before it becomes a pattern we can cut and inspect.

If the flange has two circles, identify both patterns by the components they fit. Each set of flange bolt circle dimensions should say whether it uses the main pilot and clocking reference or a different datum scheme. A single unexplained angle can put both patterns on the same reference when the assembly needs only one there. For irregular patterns, an identified hole table on the drawing leaves less room to report the right reading on the wrong hole.

A pilot centers the part and the mounting face stops it axially, but neither one sets your flange hole pattern orientation. A dowel, key or tab works if the mate uses it. Our [turning and secondary milling example](https://www.lzz-cnc.com/machined-parts/machining-examples/turning-then-milling-cylindrical-parts/) shows how we keep the angular reference tied to the turned axis and stop. You don't need to set a clocking angle for a truly symmetric assembly, provided every equivalent position clears the drain, neighboring hardware and tools.

A clearance hole for a bolt, a tapped hole and a locating dowel do different jobs. Give the position controls, usable thread depth, spotface or seat and any allowed breakout where they affect those jobs. A bolt that slips through is little help if its washer hangs off the spotface or a socket cannot reach it. A section through the tightest spot is a better check on wrench room than the hole layout alone.

## How do you set pilot fit and face runout?

Whatever bore or register locates your flange sets the fit, so for a flange pilot bore fit we need the limits and material condition of both mating diameters, plus their working lengths and shoulders. A pilot that starts into the bore but hangs on an entry radius or coating edge is not seated, even if both diameters pass. For a tight or temperature-sensitive joint, your fit assessment has to use the actual materials and temperatures of the installed parts.

Flatness and runout are separate checks. Flange face flatness looks at the face by itself; a flange face runout tolerance checks its axial variation as the part turns about the specified datum axis. If your drawing calls for circular runout, check the required circular tracks; if it calls for total runout, cover the full controlled face. Follow the project drawing's governing rules, such as the specified edition of [ASME Y14.5](https://www.asme.org/codes-standards/y14-standards). If the face also needs its own flatness limit for seating or sealing, show it separately.

The same assembly references need to survive the move from turning to drilling. If we have to turn your flange over or hold it from the outside, we plan how to locate from and protect the functional pilot and face. We also need to know whether the clocking feature will be available for alignment after finish. A production gauge used on an easy-to-reach surface isn't the final result unless it realizes the references and measurement the drawing calls for.

For a thin flange, decide which result governs: free on defined supports or restrained in a specified setup. Three supports under a loose ring do not reproduce a casing and fasteners. If running true is an installed requirement, identify the fixture or mate, fastening condition and measured band or face. Our [guide to fits and runout on turned parts](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/) explains why two readings on the same part can disagree when support, alignment or coverage changes.

## When should you use aluminum or stainless steel for a flange?

If you're weighing aluminum vs stainless steel flanges and the part needs to be light and removable, compare a specified aluminum alloy and condition first, provided the section meets the load and service requirements. For repeated loads, check stiffness and fastening as well as strength. Your calculations need material properties for the actual stock and temperature, along with bending, thrust and the loading from the bolts. An equally thick part in another alloy doesn't necessarily put the same contact load on the gasket.

For washdown, start with the fluid and cleaner, their concentrations and temperatures, and where liquid stays around bolt heads and seating pads after draining. Stainless is a candidate, not a complete callout; the grade, surface and adjoining metals still need review. If your assembly needs electrical contact or heat transfer at a pad, that surface might need a different treatment from the outside. Our [material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) covers how we carry the specified grade, condition and treatments through to finished-part paperwork. Add any material or residue restrictions the application requires.

On a pressure-containing design, the engineer responsible for the joint sets the material, geometry, gasket, bolting and validation under the governing code or specification for that installation. A machined cover can look like a catalog flange while using a different pilot, bolt pattern or gasket seat. A material certificate identifies what was used; it does not transfer a rating from a catalog part. Keep the stock and finish traceable to the approved design and its acceptance paperwork.

If your stock is hard to get, compare an alternate in the actual section, not just on a machinability chart. A grade change can affect how much stock we leave during machining, what finish works and how a tight pilot behaves after that finish. Your approval should cover the resulting fit, stiffness, corrosion or isolation needs and any reinspection. We would first look at acceptable stock forms in the specified grade before asking you to reopen your custom flange material selection.

## What finish and flatness does your gasket face need?

Pick the actual gasket before you call out the flange gasket surface finish. Its construction, contact band, load, fluid and temperature set the finish and geometry the joint needs. Your drawing should locate the band relative to the pilot and holes, name the measured roughness or profile and method, and say what marks, grooves and edges are allowed there. A broad face can give a good reading away from the one scratch that crosses the seal. The inspection needs to reach the working band and check that path visually as well as measure it.

A flat face on the bench is not enough if the flange bends away from the gasket when bolted. Flange thickness, hub, bolt seats, the mate and the pattern all affect how the assembled joint loads the seal. The [ASME PCC-1 guidelines](https://www.asme.org/codes-standards/find-codes-standards/pressure-boundary-bolted-flange-joint-assembly) apply to pressure-boundary bolted flange joints with a ring-type gasket entirely within the bolt circle and no contact outside that circle. They are assembly guidance for that scope, not a universal roughness or flatness callout. A full-face gasket still needs the requirements for the selected gasket and joint.

Your inspection plan should distinguish free-state face geometry from a trial bolted to the specified mate. If coating changes the working face, inspect the contact band and applicable dimensions after coating. The trial report needs the actual gasket and hardware and the surfaces kept clean and protected before assembly. A bare-metal reading shows where we started, not what the installer gets.

Where the project requires an assembled leak or pressure test, its drawing or governing procedure sets the setup, medium, conditions and acceptance limits. The report should name the actual mate, gasket, fasteners, finish and configuration so the result can be traced to the tested joint. A dimensional report checks what was made; it doesn't say the assembly passed a test that nobody ran.

If the flange must sit flat after coating, include the coating and the support points in the [flange purchase specification](/resources/ordering/order-custom-machined-flanges-from-a-controlled-drawing/). The receiving inspector needs both to reproduce the check.

## Which flange fits need checking after plating or anodizing?

A clearance hole can stay coated if the treatment suits the service and the hole still clears your hardware. On your drawing, flange anodizing masking callouts belong on the pilot bore, screw seat or gasket face, and a conductive pad may need to stay bare. Our [anodizing masking guide](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/) shows why the boundary at the chamfer, shoulder or intersecting hole needs a dimension or clear extent. A mask that preserves the bore size but lets a ridge reach the seating face solves only half the problem. Your design needs to account for protection on the bare area, particularly where moisture collects.

We machine to the final limits with an allowance suited to the agreed treatment, so the flange dimensions after plating or anodizing are planned against your drawing limits. On a bore that will be coated, growth into the opening on both sides reduces the diameter; the total coating thickness is not automatically the amount that grows into the fit. The finisher needs to account for preparation, coverage and variation on the actual material and geometry. A rack mark or excess buildup on the face that stops the pilot needs attention even if bore size is in limits.

| Interface | What to check after the specified finish route |
| --- | --- |
| Pilot bore or outside register | Final size, fitted length and entry, and whether the part seats against the intended stop. |
| Mounting and gasket faces | Surface requirements on the named bands and whether the seat is clear of treatment ridges. |
| Bolt and dowel holes | Final hole size, position and finish coverage; check seating where specified. |
| Mask or treatment boundary | Where the finish ends and what protection remains on each side. |
| Fit or service test | Result on the specified finished hardware and joint, if required. |

If a finished bore is undersize, don't have it opened up until the design owner agrees what protection must remain or be restored. The same goes for chasing a coated thread. We need the allowed rework, a final size or gauge result and the finish and lot details on the same job revision. That way a part that fits after rework doesn't reach receiving with an unapproved bare surface.

## When is an integral hub better than a separate mounting flange?

Start with an integral hub if the pilot and seating face need a close relationship and you don't need them to come apart. When the geometry permits, we turn the bore, shoulder and face about the same axis, as described in our [CNC turning service](https://www.lzz-cnc.com/capabilities/cnc-turning-service/). The tradeoff is stock and tool access. Cutting around the hub can turn a large share of the blank into chips, and we need your flange hub geometry drawn, including working thickness and transition radius, so the cutter clears while the mate still seats.

A separate flange makes sense when you need to replace one member or reach a sleeve that is hard to machine as one piece. The extra joint needs a pilot or other locator, axial and rotational restraint and a defined path for load or sealing. Check the stack across the hub, flange and housing. If the members are purchased separately, joined permanently or bolted for removal, the method of assembly affects what we check. For a pressure boundary, the design authority includes that new interface in the basis for acceptance.

Tool access has to work with the hardware in place, which means you judge flange thickness and fastener clearance together. The section through the tightest spot needs the bolt head, washer, nut, required thread engagement and the way each piece goes in. An integral boss can crowd the socket. A separate flange might leave more room to machine the sleeve but make it harder to pull a bolt past a pipe later. Your maintenance crew needs enough room to remove the part with the covers or other equipment in their service positions.

If you are comparing an integral flange vs separate mounting flange design, send both sections and the actual hardware envelope. We'll compare stock, setup and inspection against the fit you need; our [flange drawing and acceptance examples](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-turned-fittings-connectors-and-flanges-manufacturer/) show the mating surfaces that need to be called out. Before a run, verify any new locating surface, retention and positional or sealing requirements on the assembled first piece as specified.

## Frequently Asked Questions

### Does an equal bolt pattern need an orientation?

Only if something in the assembly fixes the angle. If your flange carries a port or must line up with a dowel, give the viewing side and angular reference along with the flange bolt circle dimensions, hole sizes and position controls. If you are leaving the pattern free to rotate between equivalent positions, verify that the hardware, ports and tool access work in each one.

### How should a flange face runout be measured?

Rotate the part about the specified datum axis and measure axial variation on the working face. The fixture, restraint and indicator or equivalent method need to realize the references on the drawing. Inspect the stated circular track or full controlled surface for the kind of runout specified. If you also need free-state flatness or an installed seating check, give each its own requirement and say which applies after finishing.

### Should a flange be stainless steel for washdown?

Not by default. Specify a grade and finish verified for the wash fluid, cleaner, temperature, duration, stresses and adjoining metals. Look at where fluid sits after washdown, especially at fasteners and where a coating ends. If mass is a constraint, compare a specific aluminum alloy and treatment too. The design and any validation still have to meet the requirements for the actual equipment and cleaning procedure.

### What should I specify for a gasket contact face?

Specify the working band and face limits for the gasket you will install. Include its mating geometry, texture and measurement method, flatness, allowed marks, edges and final finish. Show what bears on the gasket when the bolts are tightened, and include any mask boundary near the contact. If a service test is required, its approved procedure supplies the assembled configuration and limits; the face measurements are not the test result.

### Can a separate mounting flange save machining time?

Yes, if the split gives the cutter or fixture better access or allows a simpler blank, and the added joint does not consume the savings. The hub and flange still need to locate, stay retained and give the tools room. Compare the fit stack and load path of both designs. Verify any added sealing or positional requirement on the actual assembly before releasing the batch.

## Sources

- [LZZ CNC: Turning then milling cylindrical parts](https://www.lzz-cnc.com/machined-parts/machining-examples/turning-then-milling-cylindrical-parts/)
- [ASME: Y14 Standards](https://www.asme.org/codes-standards/y14-standards)
- [LZZ CNC: How to specify fits and runout on turned parts](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/)
- [LZZ CNC: Material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [ASME: PCC-1 Guidelines for Pressure Boundary Bolted Flange Joint Assembly](https://www.asme.org/codes-standards/find-codes-standards/pressure-boundary-bolted-flange-joint-assembly)
- [LZZ CNC: Which aluminum features need masking before anodizing](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/)
- [LZZ CNC: CNC turning service](https://www.lzz-cnc.com/capabilities/cnc-turning-service/)
- [LZZ Precision · Custom turned fittings, connectors and flanges](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-turned-fittings-connectors-and-flanges-manufacturer/)
