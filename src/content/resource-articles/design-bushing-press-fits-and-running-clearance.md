---
sourceId: "G21-A2"
category: "technical-guides"
slug: "design-bushing-press-fits-and-running-clearance"
title: "Designing bushing press fits and running clearance"
seoTitle: "Bushing Press Fit and Running Clearance Calculations"
description: "A press fit can close up a bushing bore. Calculate interference from the housing and sleeve limits, then check running clearance with the bushing installed."
published: "2026-12-04"
image: {"id":"g21-a2-cover","src":"/media/brand-photography-20261018/service-stainless-1120.webp","width":1120,"height":1400,"alt":"Flanged sleeve with a central bore and mounting holes","caption":"For a flanged sleeve, call out the locating diameter, seating face and working bore separately on the drawing.","origin":"image-reference","srcset":"/media/brand-photography-20261018/service-stainless-480.webp 480w, /media/brand-photography-20261018/service-stainless-800.webp 800w, /media/brand-photography-20261018/service-stainless-1120.webp 1120w"}
sources: ["https://www.igus.com/company/plain-bearings-install-and-quality-test-ca"]
---

## Quick Answer

To set the press-fit tolerance, use the finished bushing’s outside diameter in its free state and the housing bore before assembly. Your running clearance comes from the installed sleeve bore and the shaft OD at the specified condition. A press fit that holds the sleeve might close the bore enough to bind the shaft, especially with a thin wall. A plain sleeve is enough if the housing already provides location and retention; a flange or step gives you a positive seat if you need one. Your drawing should identify the working faces, datum and measuring support. The finished fit needs to work with the specified materials, temperatures and loads, not just at room temperature before pressing.

## Give a plain, flanged or stepped sleeve a specific job

A plain sleeve is the first choice for a straight housing bore if the assembly already gives you a way to set depth and keep the sleeve in place. In flanged vs straight bushings, the flange gives you a face to stop against or something a puller can reach. A flange that seats the sleeve isn't automatically a thrust bearing. If it takes end load, your drawing needs the direction of thrust, the working contact and enough supported material to carry it.

A step makes sense when your sleeve has to seat in a counterbore, locate across two diameters or clear a narrower section. For stepped sleeve machining, show which diameter locates and which has clearance, and call out the axial spacing if both shoulders are meant to bear. Two shoulders drawn flush in CAD won't share load if one never touches in the finished assembly. Your section needs the shaft, sleeve and housing together, with the working contact lengths and any reliefs called out.

Put the shaft or housing radius and the mating relief on the same section of your drawing. A sleeve that stops on a chamfer can pass the overall length check and still be too shallow in the housing. Your inspection plan should say how the inspector will tell that the intended faces have met. If the wall at the relief or the flange is also loaded, your designer should check the contact and remaining section before releasing a larger relief.

We want to see where the press or puller applies force and which side your technician can reach. A sleeve installed from one side might leave an oil hole hidden; dimension its depth and angle to a face or clocking feature you can use before pressing it home. A deep step or an internal groove can also block an ID gage or break up the working bearing length. If you're sending a sleeve to our [CNC turning team](https://www.lzz-cnc.com/capabilities/cnc-turning-service/), mark the lands that have to stay and where you'd consider a change to make cutting or measuring possible.

## How do you set bushing press fit tolerance and running clearance?

Diametral press interference is the free sleeve OD minus the housing bore, both finished and in the specified preassembly condition. Diametral bushing running clearance is the installed sleeve bore minus the shaft OD at the specified running or acceptance condition. One calculation doesn't give you the other. The amount the bore changes under press fit depends on the sleeve wall, material, housing stiffness and interference. That is why you need installed bore limits or readings with the sleeve in its specified housing.

**Example, assumed limits:** A free sleeve OD of 30.026 to 30.040 mm and a housing bore of 30.000 to 30.016 mm give 0.010 mm minimum diametral interference (30.026 minus 30.016) and 0.040 mm maximum (30.040 minus 30.000). If the installed bore is 20.020 to 20.038 mm and the shaft is 19.990 to 20.002 mm at the same specified clearance-check condition, the diametral running clearance is 0.018 mm minimum (20.020 minus 20.002) and 0.048 mm maximum (20.038 minus 19.990). The installed bore limits are independent inputs; check form, alignment and load in the actual design.

<figure class="fit-example"><img src="/media/drawing-notes/bushing-fits.svg" width="720" height="292" loading="lazy" decoding="async" alt="A compares the free sleeve OD to the housing bore. B compares the installed bore to the shaft."><figcaption>A · Interference before pressing, 0.010–0.040 mm. B · Diametral clearance after pressing, 0.018–0.048 mm. The arrows show one side only. Both values are diametral differences based on assumed limits. Gaps are exaggerated.</figcaption></figure>

<a href="/downloads/bushing-fit-inspection.csv" download>Download the bushing fit inspection sheet (CSV, English and Spanish)</a>

Before you change the bushing press fit tolerance to add interference, look at the load direction and what the fit will retain at temperature or after a long dwell. A flange or other positive retention can stop motion in a direction where friction alone isn't enough. Your engineer needs to check the installed stress, minimum housing and sleeve walls, surface condition and allowed installation force. The retention plan also has to leave a way to replace the sleeve at service.

The first trial should use the specified housing, or a fixture that reproduces its size and support. In its [installed bearing quality check](https://www.igus.com/company/plain-bearings-install-and-quality-test-ca), igus uses a go/no-go pin after pressing its own bearings into the smallest specified housing bore. That's an example of a defined installation condition, not a pin or tolerance rule for your custom sleeve. Your check needs the housing material and dimensions, gage method and pass rule, time after pressing and measurement temperature. A pin check won't show how the shaft moves under load.

When [ordering replacement bushings](/resources/ordering/order-custom-machined-bushings-and-sleeves/), record the housing bore and the shaft diameter separately. A worn sleeve alone cannot tell the shop how much interference or clearance the original design allowed.

## Control alignment and roundness on the correct surfaces

A bore can meet its size limits and still bind the shaft. A sleeve roundness tolerance limits form at an individual circular section without a datum. If you also need sleeve bore to outside diameter alignment, meaning the bore lines up with the OD that seats the sleeve, your drawing needs a datum-related requirement under its governing standard. The callout should identify the OD land or other feature that actually locates the sleeve. A general concentricity note doesn't say where the shaft is supported or which geometric check the inspector should make.

The first inspection question we ask is where the shaft runs. A diameter at the lead-in misses a tight spot farther in. Your inspector needs to reach the working sections to check the size and any specified circumferential or axial profile. For a datum-related check across that band, the report should say whether the reference was established on the free sleeve or in the installed setup. Our [turned-part guide to fits and runout](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/) explains why form and a rotating measurement relative to a datum aren't the same requirement.

If two sleeves carry the same shaft, one bore passing on its own doesn't guarantee that the pair lines up. You need the installed relationship with the housing on its specified support or machine mounts. The drawing or trial instructions should give the alignment or free movement required, how the gage or shaft reaches both lands, and whether shaft deflection under load is part of the check. Otherwise you might blame the bore size when the trouble is between the two sleeves.

Cutting the bore and OD in one setup is worth considering when the critical lands are accessible, but the inspector still needs the final geometry called for on the drawing. A remount for tool reach or a finish operation on the locating surface can change what is available to set the axis. We look for a datum feature that survives the route. Where the datum feature is treated, establish the datum from it in the specified finished state and give the drawing revision, gage and sections with the results.

## Measure the thin wall under defined support

In thin wall sleeve machining, a chuck that holds the ring round during the cut can hide the shape it takes after release. That sleeve clamping distortion only shows once the part is free, and a stiff contact gage can do the same thing on the bench. For free-state acceptance, remove the machining load and specify where the sleeve rests, its orientation and how much measuring force is allowed. If the drawing accepts the installed shape instead, name the housing or equivalent fixture and installation procedure. Report shop checks in the chuck as process readings, not final acceptance data.

A low-force contact instrument is a practical choice for local size readings if it reaches the working depth without moving the wall. An optical check works where the geometry and surface let it see the intended edge. A specified pin or ring is a fit check, not a profile of every section. We choose the method with the required depths, angles, support and force in view, especially on a long sleeve or one with an asymmetric wall.

| What to report | What receiving needs to repeat the check |
| --- | --- |
| Measured region | Working band, axial locations and angles or probe path |
| Part state | Finished free part, permitted supports or installed housing and restraint |
| Size or form reading | Instrument, relevant force, temperature and support |
| Functional fit | Gage or mate and the pass rule under the specified condition |
| Before and after pressing | Separate values tied to the same sleeve and to the identified housing or fixture |

We look for enough grip to do the cut without loading a working face. A temporary stock ring or a support during finishing can help if the geometry permits. After the support or extra stock comes off, check any specified form and fit under the drawing support. Our [measuring conditions for machined polymer parts](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/) also cover temperature and moisture where they affect readings. Compare the shop and receiving results in the same defined state before deciding that a thin part has changed size.

## Specify the bore finish and installation lead-in

A bore that runs on a lubricated steel shaft and a guide that sees occasional pin movement don't necessarily need the same texture or lay. We need the motion, load cycle, shaft surface, lubricant, debris and environment before we can review your bushing bore surface finish callout. The drawing should give a texture parameter, direction and measuring band the gage can reach. If you need to verify sliding force or wear life, the actual pair needs its own test or analysis. A finish reading doesn't measure either one.

The first job of a lead-in is to start the mating part without catching an edge. Your section should show whether the feature is a sleeve lead in chamfer on the OD or bore, or sits on the housing entrance or shaft, with its angle or size, adjacent radius and the land that must remain. A broad lead-in might cost too much bearing length, while a shallow or short one might catch a shaft or seal. We check the approach direction with the parts at their permitted limits and the press tool or mating part shown.

Groove exits and intersecting holes need their own edge and finish requirements. A raised burr dragged into the bore can score the shaft on its first stroke, and chips left in a lube pocket enter the same working area. The machinist needs a way to get to those edges and verify them after coating or cleaning, with the areas that must stay bare or protected shown on the drawing. A roughness reading near the bore mouth won't show a sharp edge at a port deeper in the sleeve.

If the entry is fit-critical, use the intended mating part, installation tooling, support and lubricant in the trial. Your report should say whether it started and seated within the specified force or marking limits, and how the fixture aligned it. After inspection, keep the bore and lead-in faces separate in the pack where the parts would otherwise touch. A bruise on the entry can make the next operator think the bore is undersize before the shaft reaches it.

## Choose metal or plastic over the full temperature range

When you weigh metal vs plastic bushings, don't let a change from bronze or steel to a polymer or another alloy inherit the old fit. A polymer can take up moisture or creep during a loaded dwell; a metal sleeve still needs a check for wear or corrosion at its mates. The comparison needs the actual grade's published properties for the relevant direction, condition and temperature, as well as the shaft, housing, load, lubricant and fluid. If your clearance margin is small, verify the assembly with that grade.

Startup can be the tight condition even when your assembly runs freely once warm. The shaft and housing may heat at different rates, and the housing restraint changes how the sleeve expands. Your designer needs the predicted clearance and retention at startup, steady operation and after a specified hot or wet dwell. That takes the temperature at each component where it differs, the load and contact, and the lubricant or dry-running conditions. A material's published temperature range by itself doesn't show whether that installed fit will work.

For a sleeve thermal expansion fit, compare the same sleeve and housing at the specified cold and working conditions. Measure the installed bore in its working band and the paired shaft OD at its corresponding condition. The report should identify the pair, how it was pressed, the temperature and time held at each state, and the support, moisture and any applied load that affect the reading. Use the drawing's acceptance value for each check, and include a qualified fit or motion trial if required. That comparison needs actual readings; don't predict bore shrinkage from the interference number alone.

Do the final fit check after the complete surface route. Coating can add material on either diameter, and grinding or honing can move a working edge or change the texture. Your bushing post treatment dimensions should say which apply to the free finished sleeve and which apply after installation, including the support and temperature for each. If you change the alloy, polymer or treatment on a replacement, revisit load, wear and shaft surface as well as fit before signing off the old dimensions on the new material.

If you want us to review a bushing press fit tolerance, send the sleeve, shaft and housing section with both pairs of size limits. Include the working grade, service conditions and the finished and installed checks you need to make before the drawing is released.

## Frequently Asked Questions

### What does the flange on a bushing do?

A flange gives the sleeve a face to seat on or a positive stop for insertion depth. It carries thrust only if the drawing and remaining wall provide for that load. Check the corner clearance and support at the housing face. If the housing already sets depth and retains the sleeve, a plain sleeve might do the job without a flange.

### How do I calculate running clearance for a pressed sleeve?

Diametral running clearance is the installed bore diameter minus the shaft OD at the specified condition. For the minimum, use the smallest installed bore and largest shaft; for the maximum, use the largest installed bore and smallest shaft. Check those limits against the required service clearance. Use the free sleeve OD and housing bore separately to calculate interference before pressing.

### What tells me a sleeve bore is aligned with its outside diameter?

A datum-related check of the working bore to the locating OD is the right choice if that OD locates the sleeve. Use the drawing's specified control, axis, measuring locations and support, and check bore roundness separately where needed. If two sleeves support one shaft, check their installed alignment together; a passing loose sleeve does not prove the pair will line up.

### Can an ordinary contact gauge inspect a thin sleeve bore?

Only if its force and support don't deform the bore enough to affect the result. Use a low-force instrument or another agreed method where the wall moves under contact. Identify the working band and the state called out for acceptance. If you also use a pin or mating shaft, give that fit check its own pass rule and keep the free and installed readings separate.

### How do I choose a sleeve finish for hot or wet operation?

The right finish is the one suited to the actual material pair, media, lubricant, temperature and load. The drawing should give the working-band texture, lead-in and areas that need treatment or protection. For a fit sensitive to heat or moisture, your report should link the installed bore and shaft readings to the mate IDs and the specified temperature or moisture condition.

## Sources

- [LZZ CNC: CNC turning service](https://www.lzz-cnc.com/capabilities/cnc-turning-service/)
- [igus: Plain bearings installation and quality test](https://www.igus.com/company/plain-bearings-install-and-quality-test-ca)
- [LZZ CNC: How to specify fits and runout on turned parts](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/)
- [LZZ CNC: Why machined plastic parts need defined measurement conditions](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/)
