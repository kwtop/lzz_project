# How to specify fits and runout on turned shafts

## Which surfaces locate the shaft?

A bearing can stop short of the shoulder even when every diameter on the shaft passes inspection. The inner ring may be resting on the fillet. Before moving the shoulder or tightening a diameter tolerance, draw a section through the assembled parts and mark where each surface should touch.

To specify shaft fits and runout, start with the bearing designation and the axis the shaft runs on. Choose the seat limits for the load on that ring. Check the internal clearance again after mounting. Show how much of the shoulder supports the ring face and which journals establish the datum axis for inspection.

A seal lip and a removable coupling on the same shaft usually need different lengths of finished surface. Mark each contact band and its lead-in. In [LZZ's flanged turned assembly](https://www.lzz-cnc.com/machined-parts/gallery/custom-cnc-turned-stainless-steel-components-manufacturer-and-precision-shaft-supplier/), the bore and flange face provide common references. If the flange seats against a shaft shoulder, include that mating face when you dimension the assembled length.

## Set the bearing seat size, form and finish

Identify which ring sees a load that rotates relative to it. A loose ring under a rotating load can creep on its seat. Look up the bearing maker's recommendation for the load, speed and temperature difference between the parts. Shaft and housing construction matter too. A hollow shaft can respond differently to an interference fit than a solid one of the same outside diameter.

[SKF's rolling bearing catalog](https://cdn.skfmediahub.skf.com/api/public/0901d196802809de/pdf_preview_medium/Rolling_bearings_-_17000_1_EN_pdf_preview_medium.pdf) covers these choices under bearing interfaces. The fit table in [SKF's dry-lubricated bearing guide](https://cdn.skfmediahub.skf.com/api/public/094abc84edb75bdd/pdf_preview_medium/094abc84edb75bdd_pdf_preview_medium.pdf) shows how the recommendation changes with ring loading for that particular range. Use the data for your selected bearing. Check how you'll install and remove it against the maker's instructions, such as [SKF's installation guide](https://cdn.skfmediahub.skf.com/api/public/0901d1968024f02a/pdf_preview_medium/0901d1968024f02a_pdf_preview_medium.pdf).

### Calculating clearance and interference

A clearance fit allows the shaft to enter the hole without dimensional interference. A transition fit can give clearance or interference, depending on where the actual sizes fall within their limits. In an interference fit the shaft overlaps the bore dimensionally before assembly. Check both extremes at the same reference temperature.

For a hypothetical sliding sleeve at room temperature, take a bore of 20.020 to 20.040 mm and a shaft of 20.000 to 20.010 mm. The tightest pair gives a minimum diametral clearance of 20.020 − 20.010 = 0.010 mm. The loosest pair gives 20.040 − 20.000 = 0.040 mm.

Now assume a bearing bore of 30.000 to 30.012 mm and a shaft seat of 30.019 to 30.028 mm. Subtract the bore from the shaft this time. Minimum diametral interference is 30.019 − 30.012 = 0.007 mm. Maximum interference is 30.028 − 30.000 = 0.028 mm.

Both examples illustrate the arithmetic only. They omit form errors, surface effects and changes in operating temperature. For a purchased bearing, use the maker's actual bore limits and the finished shaft limits. Check mounting force and the reduction in bearing internal clearance separately. The interference you calculated at the seat won't tell you how much clearance remains between the rolling elements and raceways.

### Reading a fit designation on a stepped shaft

When specifying stepped shaft diameter tolerances, give the nominal size of each step and the applicable edition of the standard. In H7/g6, H7 describes the hole tolerance class and g6 the shaft class. The letters identify the tolerance positions and the numbers give the grades. Look up the limit deviations by size in [ISO 286-2](https://www.iso.org/standard/54915.html). A purchased bearing may have quite different bore limits from an H7 hole.

[MISUMI's NSFRMHG rotary shaft](https://us.misumi-ec.com/pdf/fa/2019/2019_US_0878.pdf) has a stepped, tapped end. Its catalog drawing assigns h9 to the main diameter D and h7 to the step P. If the step carries your bearing, use P for the fit calculation. Using the class for D would give you the wrong limits.

For [LZZ's custom CNC-turned components](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-turning-manufacturer/), the released drawing identifies each fitted diameter and its runout limit. A catalog shaft makes sense when the selected configuration meets the assembly requirements. If a seal track must run true to the bearing seat, check whether the specification covers that relationship. The diameter classes alone leave it open. For a custom shaft, mark the track, datum and permitted runout so we can review the inspection setup before quoting.

Specify the bearing seat surface finish and form over the working length. Exclude the chamfer, relief and fillet when you work out how much shaft actually supports the ring. A diameter reading at the entry can miss a taper farther along the seat or inside a sleeve.

## Position the shoulder and clear the bearing corner

To check shaft shoulder fillet clearance, draw the largest permitted finished fillet against the bearing's minimum corner chamfer. Then compare the usable shoulder diameter with the maker's abutment limits. An undercut can clear the corner, but the designer still needs to check the section left at the root under load.

Dimension the shoulder from the face that locates the assembly. In a gearbox, two shoulders may set the space for bearings, spacers, washers and retaining rings. Follow the axial load through those parts to identify the face that takes the thrust. Check the tolerance stack for the required adjustment or end float. On a snap ring groove, mark the loaded flank and any edge break required after finishing.

At first article, seat the actual bearing or an agreed functional gauge against the shoulder. Record which part or gauge you used, how you mounted it and the direction of measurement. Report the allowed and measured projection or gap. If a nut holds the stack together, check usable thread engagement with all components seated.

A shoulder dimension on a loose shaft and the projection of an installed ring describe different conditions. If the ring leaves a gap, check where it touched the fillet and how much shoulder face was available. A change to the radial fit also warrants a fresh check of mounted internal clearance with the bearing supplier.

## Cylindricity, circular runout and total runout

A journal can be round and straight yet sit at an angle to the bearing axis. Cylindricity controls the form of the cylinder itself, without a datum. Runout relates the surface to an axis established from the datum features. Use the drawing's stated standard and edition, including [ASME Y14.5](https://www.asme.org/codes-standards/y14-standards) where specified.

| What the feature has to do | What to specify or check |
| --- | --- |
| Journal holds its cylindrical form | Cylindricity over the specified surface, without a datum |
| Seal track runs true at each circular section | Circular runout relative to the bearing datum axis |
| Seat runs true over the full working span | Total runout relative to the specified datum axis |
| Shoulder locates the inner ring | Axial location from the seating reference and any face geometry control |
| Side feature locates a pin or key | Turned axis, axial stop and an angular reference where needed |

### Circular vs total runout on shafts

For radial circular runout, hold the indicator at one axial position. Rotate the shaft through a full turn about the specified datum axis and take the difference between the highest and lowest readings. Evaluate each section separately. [Hexagon's circular runout documentation](https://nexus.hexagon.com/documentationcenter/en-US/bundle/pcdmis-2026.1-core/page/geometric_tolerances/Circular_Runout.htm) describes the corresponding check in coordinate measurement software.

For radial total runout, traverse the controlled length as the shaft rotates. Keep a common zero and take the full spread of readings over the surface. Adding individual circular runout values gives the wrong result. A smooth taper centered on the datum axis, for example, can show little variation in any single circle while the indicator moves steadily as you travel along the shaft.

On a shoulder face the indicator reads axially. For circular runout, keep the contact at a fixed radius through each turn. For total runout, cover the specified face across its radial extent. [KEYENCE's runout diagrams](https://www.keyence.com/ss/products/measure-sys/gd-and-t/type/run-out-tolerance.jsp) and [Hexagon's coordinate metrology guide](https://hexagon.com/resources/resource-library/intro-coordinate-metrology) give further background.

### What to record with each result

| Characteristic | Measurement coverage | Question for receiving inspection |
| --- | --- | --- |
| Diameter | Sections along the fitted length, including the bore at depth | Did both teams check the same band after finishing? |
| Form | Points or traces across the controlled surface | Could the sampling plan detect the shape error of concern? |
| Circular runout | Individual sections about the datum axis | Which contacts established the axis and supported the part? |
| Total runout | Entire controlled surface about the datum axis | Did the measurement cover the full extent with a common reference? |

Lathe centers can establish a different axis from the finished journals. A chuck reading helps diagnose a setup problem. Use it for acceptance only if the setup meets the drawing's datum and support requirements. Likewise, a software alignment to a different feature changes what you measure. Keep the locating contacts and indicator path with the results.

## Locate cross-holes and flats after turning

A cross-hole can be the right size and the right distance from a shoulder and still miss the coupling pin. A plain cylinder gives you no angular zero. If the hole has to align with a keyway, use the keyway center plane or another defined feature to set the angle. In our [turning and secondary milling example](https://www.lzz-cnc.com/machined-parts/machining-examples/turning-then-milling-cylindrical-parts/), the turned bore and a face provide references for a separate milling setup.

For a pin or fluid connection, specify the hole position, orientation and finished depth from the functional references. If the drill breaks into a bore, describe the permitted edge condition and cleanliness at the intersection. Allow access for deburring and inspection. If a probe or camera can't reach the edge, agree on a way to verify it before drilling.

A wrench flat needs enough width and length for the tool. A flat that locates a clamp or transmits torque may also need an angular tolerance. For a sensor mount, give the distance from the axis and the axial position. On a hollow shaft, show the wall left under the flat and the cutter clearance at the shoulder.

Whether we use one machine or move the part to another fixture, protect the locating surfaces. A cross-hole may be easier to deburr before grinding, but the wheel can change the edge. Recheck any affected features and datums after grinding. Keep the turning and milling results tied to the same part and drawing revision.

## Support slender and hollow shafts during machining and inspection

A long shaft can deflect away from the tool and spring back after the cut. On a slender shaft, machining support matters most over the longest free span. We look for a tailstock or steady rest position that leaves room for the tool. Mark the bearing and seal areas that must stay free of contact marks. Our [CNC turning service](https://www.lzz-cnc.com/capabilities/cnc-turning-service/) covers the workholding options we review for each blank.

A hollow shaft saves mass or provides a passage. Relate the bore to the outside profile wherever wall thickness or rotation depends on it. For tube stock, check the grade, condition and machining allowance on both surfaces. For a long bore machined from solid stock, allow room to cut, deburr and measure at full depth.

Thin sleeves can move under clamping or gauge pressure. Specify whether to inspect the part free or under a defined restraint. If a temporary extension or steady-rest land comes off late in machining, plan the next locating points before removing it. A shaft lying horizontally can sag between supports. Record their positions for final inspection even when the cutting setup used different ones.

The section under a keyway, thread or cross-hole may govern the design. For critical loads or high speeds, have the design engineer check the remaining section, stiffness and balance. Leave enough stock to correct distortion after heat treatment without cutting below the required wall thickness or journal diameter.

## Inspect seal tracks and fitted lengths after finishing

Plating adds material where it remains. Anodizing can change a fitted diameter, electropolishing removes material and grinding can move a shoulder. Mark the treatment boundaries, masked areas and any approved sizing after treatment. The [material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) helps separate in-process measurements from final acceptance limits.

For shaft sealing surface roughness, start with the seal maker's requirements for the selected part number, medium, speed and direction of rotation. Check the lay and any restrictions on machining lead. [SKF's radial shaft seal specifications](https://www.skf.com/se/products/industrial-seals/power-transmission-seals/radial-shaft-seals/technical-specification) explain how directional marks can cause leakage in one direction of rotation. A polished journal can still have directional tool marks. Show the full path of the lip over its axial travel and the entry it crosses during installation. Specify where to measure texture and how to check the entry for damage.

Check the usable axial length between actual contact faces. A coating edge can extend into a relief, or a ground face can move the stop for a spacer. If a retainer sets preload, verify seating and engagement with the finished stack. Include clip grooves, thread entries and any seal-critical edges. For fluid connections, see the [thread and seal guide](https://www.lzz-cnc.com/resources/technical-guides/choosing-thread-and-seal-requirements-for-machined-fittings/).

### When two runout readings disagree

Compare the same finished part and drawing revision at the agreed temperature. Reproduce the datum setup, supports, contact force and measurement path. Check whether one fixture straightens the shaft or distorts the sleeve. Keep both sets of readings and setup notes while you resolve the difference. Regrinding the journal at this point could spoil a fit that was already within limits.

When [approving the first stepped shaft](https://www.lzz-cnc.com/resources/ordering/order-custom-precision-stepped-shafts/), record each journal's size, surface finish and geometric results together. Attach the agreed method to the acceptance record if it affects the verdict. Use the same supports at receiving inspection. For repeat orders, review changes to grinding or coating boundaries, keep markings off the contact bands and separate the working surfaces in transit.

## What to send with the shaft drawing

For a quote, send the bearing and seal data with a section through the shaft and housing. Identify the mating parts, fitted lengths and shoulder positions. Mark the functional axis and final inspection conditions. Match the model and drawing units and revisions, and include the material grade, condition, hardness requirements and final treatment.

Give the quantity, destination, required dimensional report and any first-article or sampling plan. If you've tried the assembly, tell us which parts you used, how you mounted them and what you measured. That lets us distinguish the interfaces already checked from those we still need to inspect.

## Frequently asked questions

### Which shaft tolerance should I use for a bearing seat?

Select the bearing first. Use the maker's fit recommendation for the ring load, temperatures and mounting method. Give the finished shaft limits or the nominal size and tolerance class. Check both fit extremes against the bearing bore limits and verify internal clearance after mounting.

### How do I keep the bearing off the shaft fillet?

Check the largest finished fillet against the smallest bearing corner chamfer in section. Leave enough shoulder face to support the ring. If you add a relief, verify the remaining shaft section and confirm seating with the bearing or an agreed gauge.

### When should I specify total runout instead of cylindricity?

Use total runout when the full surface must run true to a datum axis. Cylindricity alone suits a requirement for the journal's own form. For repeatable runout checks, document the datum contacts, support positions, indicator path and finished condition.

### How should I dimension a shaft cross-hole?

Locate the hole from the working axis and an axial face. Add an angular reference if the hole has to line up with another feature. Specify size, orientation, depth or breakthrough and the edge condition inside the bore. Recheck any relationship affected by finishing.

### What changes when a shaft is hardened or coated?

Hardening can distort the shaft. A coating can change the fitted dimensions. Check size, usable length, texture and runout after the last operation, including any final grind. Tie required hardness readings or process records to the specific shaft and the stage at which you checked it.

## Sources

- [SKF dry-lubricated bearings](https://cdn.skfmediahub.skf.com/api/public/094abc84edb75bdd/pdf_preview_medium/094abc84edb75bdd_pdf_preview_medium.pdf)
- [ISO 286-2 tables of tolerance classes and limit deviations for holes and shafts](https://www.iso.org/standard/54915.html)
- [ASME Y14 standards, including Y14.5 on dimensioning and tolerancing](https://www.asme.org/codes-standards/y14-standards)
- [LZZ CNC turning followed by milling on cylindrical parts](https://www.lzz-cnc.com/machined-parts/machining-examples/turning-then-milling-cylindrical-parts/)
- [LZZ CNC turning service](https://www.lzz-cnc.com/capabilities/cnc-turning-service/)
- [LZZ material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [MISUMI rotary shafts with one stepped and tapped end](https://us.misumi-ec.com/pdf/fa/2019/2019_US_0878.pdf)
- [LZZ custom CNC-turned components](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-turning-manufacturer/)
- [LZZ workshop and equipment](https://www.lzz-cnc.com/factory/#workshop)
- [Critical features on a CNC drawing](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
- [Datums and hole position on circular parts](https://www.lzz-cnc.com/resources/technical-guides/datums-and-hole-position-on-circular-machined-parts/)
