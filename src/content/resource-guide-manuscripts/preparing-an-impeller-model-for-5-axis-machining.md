# Preparing an impeller model for 5-axis machining

## Quick Answer

The tip of a cutter can reach the blade root while the holder still fouls the next blade. Before choosing simultaneous five-axis machining for an impeller, we follow the whole tool assembly through the narrowest passage. The cutter and holder need to clear the blank and fixture all the way in and back out. For inspection, the bore and seat that locate the rotor give you repeatable references, with clocking where the drawing calls for it. The finished thickness sections and profile zones use that same setup. If a shroud hides a surface you need to cut or measure, settle the route and inspection stage before buying stock.

## Will the cutter and holder clear the blade root?

A cutter tip can reach the root in CAD while the holder clips the next blade. In a review for simultaneous five-axis impeller machining, we put the actual cutter, shank, holder, stock, and fixture in the setup and look for clearance on the way in, during the cut, and on the way out. A screenshot at one angle won't prove impeller blade root tool access. Our [five-axis machining review](https://www.lzz-cnc.com/capabilities/5-axis-cnc-machining/) checks machine travel, tooling, and workholding through the motion the job needs.

The deepest root is a good place to start checking impeller passage cutter clearance, but a splitter blade can pinch the available space farther up the passage and a partial shroud can block the turn even if you have room at the outlet. We need sections through the inlet, outlet, hub blends, and tight spots, with the fixed profiles and edge shapes marked. If the only clear path needs a different orientation, the shop has to show what will locate and support the rotor in that setup.

Diameter alone doesn't tell you if you have a workable cutter. We also look at flute length, stickout, holder size, and the angle needed along the root. A long tool or a thin blade can deflect. Even with a collision-free path, the shop may need a test cut to see how the surface comes off the machine. If extra room would take a different root fillet, your designer checks the change for strength, flow, and inspection before releasing new geometry.

A probe or scanner needs its own access. If the shroud goes on later and you need checks both before and after closing, the drawing package needs to identify which surfaces are measured at each stage, plus how you'll inspect edges and confirm the passage is clear of debris before assembly. If a required surface is out of reach, agree on another method or leave the inspection item open. A toolpath isn't a measurement.

In a [centrifugal impeller toolpath study](https://prl.ie.nthu.edu.tw/wp-content/uploads/2019/07/30_An-integrated-framework-of-Tool-Path-Planning-in-5-Axis-Machining-of-Centrifugal-Impeller-with-Split-Blades.pdf), the authors divided the hub and passages into machining regions, changed cutter orientation to avoid collisions, and machined a Bakelite test impeller on a Haas VF6TR. The paper uses “split blades” to mean shorter splitter blades between full blades, not a rotor built in pieces. It illustrates how to check a path, not what a shop can hold for your metal, tooling, or drawing.

## How should you measure blade thickness and profile?

Put the blade number, section location, and measurement direction on the inspection plan next to each impeller blade thickness tolerance. At a given blade height you might need a reading near the leading edge, another in the middle, and one at the trailing edge. A thickness taken normal to the local surface need not match the distance measured in a fixed section plane. Your model and drawing should say which you want, and where the thin edge and its transition are evaluated.

When you call out surface profile, include the governing drawing standard and datum references as well as the areas that must be checked on each blade. Our [guide to CNC drawings and inspection](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/) ties the measurement method to the feature and the way the part is located. For impeller surface profile inspection, a scan that works for the broad blade face isn't necessarily a way to measure texture or check a thin edge. The inspector checks access, repeatability, and uncertainty against the tolerance for each region.

On a scan, the inspector needs to show where the points were taken and how they were aligned. If the drawing uses hub datums, a best fit over the whole blade cloud isn't an acceptance alignment. Where the root or a thin edge is hard to see, the report should name the missing area. Your designer and inspector then decide whether an earlier measurement before closure, a different method, or a design change is needed to cover it.

Actual readings beat “matches CAD.” The inspector records each value against a blade ID, section, method, and finish state so another inspector can repeat the check. At the tip or under a shroud, your plan should identify the points or path that represent the finished profile and the mounted condition used to check clearance. If local edge work is allowed, the drawing needs the limits or defect criteria before you accept the result.

## How do you locate the blades from the hub bore and seat?

Use the surfaces that locate the rotor in the equipment. A shaft fit often makes the bore the radial reference; a shoulder or seat locates the rotor axially, with a key or other clocking feature where required. Your drawing gives the fit, diameters, safe installation conditions, and datum order for that assembly. From those same references, the designer locates the blade profile, axial position, and outside envelope.

The inspector uses the drawing datums, not the surfaces that were easiest to hold in the mill. A blade-only best fit can hide a bore offset or a tilted seating face, so it says little about impeller bore to blade alignment. In the fixture plan for simultaneous five-axis impeller machining, we show how we carry the hub references from one operation to the next, including how we pick them up after roughing from temporary stock. The final profile report identifies the inspection setup so you can tell whether an offset is in the part or the alignment.

When you specify the impeller hub bore fit, give the length over which the shaft locates. One reading at the mouth can miss a tight spot farther in. Our [guide to fits and runout on turned parts](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/) calls for checking through the fitted length in the finished state. If the drawing specifies runout as well, a correct bore diameter won't satisfy it; the inspector measures the controlled surface relative to the specified datum axis.

A bore that goes over the shaft isn't enough. The seat needs to put the rotor at the right axial position relative to the casing, and the blade tips need the radial and axial clearances on the assembly drawing. Agree what will be checked on the bench and what needs the actual mounted part. If operating temperature changes fit or clearance, your equipment designer sets the requirements for that range; a room-temperature trial covers only the condition tested.

After treatment, the inspector needs access to the working datums again. If the bore or seat is coated, masked, or touched by a permitted correction, have the report show the final size and relationship before using it to accept blade position. As-cut measurements help diagnose where a shift happened. Acceptance uses the required final condition, and any running trial uses the shaft and casing references specified for that trial.

## Which alloy and stock condition should you put on the drawing?

Your design engineer chooses stock for the fluid and cleaning chemistry, temperature, speed, load, wear, corrosion, and required finish, not just for easier cutting. Compare properties for the actual form and condition at the temperatures you need. If this is part of pressure or rotating equipment, the equipment drawing and governing standard set the requirements; a bar datasheet doesn't rate the finished rotor or assembly. The designated engineer or test facility handles any functional qualification.

The [TIMETAL 6-4 datasheet](https://www.timet.com/documents/datasheets/alpha-and-beta-alloys/timetal-6-4.pdf) distinguishes Grade 5 Ti-6Al-4V from its ELI and ruthenium-bearing variants and labels tensile data by product form and condition. The [Special Metals INCONEL alloy 718 bulletin](https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf) distinguishes as-cold-rolled sheet from cold-rolled and aged sheet; it calls those values typical, not specification limits. If you're comparing titanium vs Inconel impellers, don't use a sheet value for a blank of a different form or condition. If you're considering stainless steel impeller machining instead, specify the grade, product form, and condition before comparing resistance to the media and the mechanical properties you need.

Once you've chosen the stock, we check what that means at the machine. Another alloy or heat treatment can change cutting time, which cutter reaches the root, and how we support thin blades or a finished land. If treatment could move the part, agree when the hub and blades are finished and measured. Your order should specify the required material paperwork and how the heat or lot, form, and rotor ID stay linked through any outside operations.

A substitute blank is an option for a geometry-only trial if it represents the features you're checking. It won't show how the specified alloy, treatment, or finish will behave in service. If a stock change is proposed after a trial, have the design owner review the material documents against the test plan and say which checks need to be repeated. The production release still names the exact grade and condition that were accepted.

## What will polishing or coating do to the finished passage?

The limits that govern fit and flow, including your impeller surface finish requirements, apply to the finished surfaces. Polishing removes material and can thin a trailing edge or round a profile you meant to keep. Coating buildup on opposing passage walls reduces the gap where it builds into the opening, so any impeller coating dimensional allowance has to count both walls. Our [material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) calls for checking allowance and coverage against the process and the final dimensions, rather than applying one nominal buildup everywhere.

**Example (hypothetical):** An uncoated passage measures 3.20 mm wide at one section. If a uniform 0.04 mm builds directly into the gap from each wall, the remaining width is 3.20 mm − (2 × 0.04 mm) = 3.12 mm at that section. On the part, verify surface preparation, actual coverage inside the passage, and the measurement direction rather than assuming both walls build evenly.

| Feature | What to show on the finish drawing |
| --- | --- |
| Leading and trailing edges | Finished profile and thickness, permitted edge treatment and its extent |
| Root and transition | Required surface texture or finish, contour limits, and access for inspection |
| Tip, shroud, or passage | Clearance or width at the named section, with coating and mask boundaries |
| Hub bore and seat | Protected areas and final fit and location checks |
| Balance correction zones | Locations and limits from the drawing or procedure, finish restoration and reinspection as required |

The finisher needs to know where the mask ends. “Mask bore” leaves the entry chamfer and the seat open to interpretation, so identify the protected surfaces and the allowed transition on the drawing. If coating ends in a step across the mating shoulder, you can lose the fit you just paid to machine. Show how far polishing may reach into a controlled root blend; an appearance note gives no limit on how much of the profile can come off.

For each thickness or profile that finishing can change, the inspection plan needs to distinguish an in-process reading from the one you sign off. If the drawing or referenced standard requires balance work, agree on the rotor build and permitted correction areas before finishing. The last report needs to reflect any specified finish restoration and dimensional checks on surfaces affected by the correction, not simply carry over the readings from before it.

## Should you machine, split, or cast the impeller?

With an open impeller, we start by looking at access from the open side. Where a fixed tool angle clears the passage, indexed work is an option. The case for simultaneous five-axis impeller machining is a curve that needs a changing approach to clear the surrounding blade or hub while the cutter is engaged. Even then, the tool assembly and fixture have to fit the actual setup, and the shop has to carry the working datums into any second operation.

A partial cover or full shroud changes the review, and that is the real difference in open vs closed impeller machining. If the cutter and holder clear an inlet or outlet and the inspector can verify the finished surfaces, a one-piece route is worth considering. If you can't reach a required area from either end, don't assume that more axes make it possible. Compare an engineered split or separate shroud, a qualified near-net casting with finish machining, or another approved process before committing to a blank.

A split design gives you access to cut and measure some surfaces before closing, but you still have to check the joining interfaces and the finished rotor. For a cored casting, plan for core position, wall and passage dimensions, finish stock, material, and casting integrity. In a machined vs cast impeller decision, a one-piece machined prototype can check mating dimensions where access permits. It doesn't qualify the properties or internal surfaces of a later casting; your engineer decides when a trial part has to match the production route.

Send us the full model and drawing with the material condition, final limits, and what you need inspected before or after assembly. Mark which surfaces we must leave unchanged. We'll review what we can reach and measure and flag gaps before you buy the stock. If a different route calls for a revised rotor, release the new model, drawing, and inspection plan together.

## Frequently Asked Questions

### What should I send to check tool access to an impeller root?

Send the whole rotor model and the stock and workholding constraints, not just a section through the root. We need the neighboring blades, overhangs, covers, and protected surfaces to check the actual cutter and holder on the way in and out. Tell us which root surfaces need final measurements so we can review inspection access too.

### Can a shop inspect blade profile and thickness from a scan?

Yes, where the scan reaches the required surfaces with the resolution and uncertainty your limits need. Align the comparison to the drawing datums and use the named blade sections and directions for thickness. Have the inspector list coverage and blind spots, provide another method where required, and identify the finish state that was measured.

### How do I choose between titanium, stainless and Inconel?

Choose the exact grade, stock form, and condition that meet the rotor's service requirements. Look at data for the actual fluid, temperature, speed and load, and at the corrosion or wear your equipment designer expects. Use material producer tables only for the forms and treatments they describe. Confirm the required stock, lot paperwork, and qualification before machining.

### Does polishing or coating need a separate drawing note?

Yes, where the treatment changes a controlled surface. Mark the finish zones and boundaries and say which blade thickness, profile, gap, and fit limits apply afterward. Include the measurement sections and any areas that have to be masked. A texture requirement won't tell the finisher how much material can come off a trailing edge.

### Can a fully enclosed impeller be machined in one piece?

Yes, if the tooling can reach every required cut and the shop can verify the finished surfaces. Start by reviewing the inlet and outlet approaches with the actual tool and holder. If a passage blocks machining or inspection, compare a designed split or a casting with finish machining, including what needs to be checked after joining or casting.

## Sources

- [LZZ CNC: 5 axis CNC machining](https://www.lzz-cnc.com/capabilities/5-axis-cnc-machining/)
- [National Tsing Hua University PRL: An integrated framework of tool path planning in 5-axis machining of centrifugal impeller with split blades](https://prl.ie.nthu.edu.tw/wp-content/uploads/2019/07/30_An-integrated-framework-of-Tool-Path-Planning-in-5-Axis-Machining-of-Centrifugal-Impeller-with-Split-Blades.pdf)
- [LZZ CNC: Critical features CNC drawing](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
- [LZZ CNC: How to specify fits and runout on turned parts](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/)
- [TIMET: TIMETAL 6-4 datasheet](https://www.timet.com/documents/datasheets/alpha-and-beta-alloys/timetal-6-4.pdf)
- [Special Metals: INCONEL alloy 718 technical bulletin](https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf)
- [LZZ CNC: Material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
