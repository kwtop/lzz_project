---
sourceId: "G31-A2"
category: "technical-guides"
slug: "custom-gear-data-tooth-accuracy-and-mesh"
title: "Custom gear data, tooth accuracy and mesh inspection"
seoTitle: "Gear Module and Tooth Count: Pitch Diameter and Mesh"
description: "A module 2 spur gear with 20 teeth has a 40 mm reference diameter. See what the gear drawing needs for tooth accuracy, backlash and mesh inspection."
published: "2026-12-07"
image: {"id":"g31-a2-cover","src":"/media/source-details/gear-cylindrical-examples-1200.webp","srcset":"/media/source-details/gear-cylindrical-examples-480.webp 480w, /media/source-details/gear-cylindrical-examples-800.webp 800w, /media/source-details/gear-cylindrical-examples-1200.webp 1080w","width":1080,"height":1440,"alt":"Large cylindrical gears with machined bores and visible teeth in a workshop","caption":"Cylindrical gear forms from the LZZ parts archive. The gear drawing and inspection report identify the tooth geometry and accuracy for each order.","origin":"original-photo"}
sources: ["https://www.iso.org/standard/84949.html","https://www.iso.org/standard/45309.html","https://www.iso.org/standard/33094.html"]
---

## Quick Answer

Set gear tooth accuracy requirements for the finished part, then check backlash and contact with the actual mate. Start with the shaft layout and gear type: a cylindrical involute gear and a bevel pair don't use the same geometry or accuracy system. Your drawing needs tooth count, module or diametral pitch, pressure angle, any profile changes, and the bore and seating face that locate the gear. Ask for measurements after the last operation that affects those features. A gear that passes its tooth inspection still needs to mesh at the specified shaft spacing, axial position, and test conditions.

## Should you use a cylindrical gear or a bevel gear?

If you're weighing spur vs bevel gears, the shaft layout decides. For parallel shafts, start with a cylindrical pair. Straight-tooth spur gears are one choice; a helical pair is another where the design calls for it. For intersecting shafts, look at bevel gears with the shaft angle and mounting distances defined for both members. If the equipment uses a hypoid pair with offset axes, the offset is part of the gear data. A bevel set that looks similar in a catalog isn't a substitute for it.

On a repair, the two shaft axes, their supports, and the gear that's staying in service set the layout. Even two gears with the same tooth count can put their faces in different places once you seat them. A bevel gear picked by cone size alone might sit too far along the shaft, leaving the contact in the wrong place. Your drawing should identify the mate and the dimensions that put each gear where it runs.

If you are choosing between bevel and custom cylindrical gears for a new gearbox, your designer needs the ratio, speed, torque, reversals, duty, temperature, and space for the bearings and retainers. The choice affects forces on the supports, noise, lubrication, and access for assembly and adjustment. When a supplier proposes a different tooth orientation because it is easier to cut, check whether the housing or bearings would also have to change. A quote for a replacement should follow the verified layout unless that redesign is part of the job.

[ISO 21771-1](https://www.iso.org/standard/84949.html) defines geometry for cylindrical involute gears and gear pairs within its scope. [ISO 17485](https://www.iso.org/standard/33094.html) is an accuracy classification for unassembled bevel and hypoid gears and pairs within its scope. Your design needs to spell out the gear tooth accuracy requirements for the chosen family. A geometry standard helps you describe what to cut; the shaft layout and the actual mate still tell the fitter where the pair has to run.

## What module, tooth count, and pressure angle go on the drawing?

For a metric spur gear, reference diameter is the module times the number of teeth, `d = m × z`. The gear pressure angle specification is part of the tooth definition, not something the shop should infer from that diameter. For helical teeth, your drawing needs to say whether the module and pressure angle are given in the normal or transverse plane, and give the helix angle and hand. For inch-system teeth, give diametral pitch and its convention.

**Example:** A spur pinion with module 2 mm and 20 teeth has a reference diameter of 2 × 20, or 40 mm. Its 40-tooth mate at the same module has an 80 mm reference diameter. For an unshifted external spur pair at the standard reference setting, the nominal center distance is (40 + 80) / 2 = 60 mm. That's a geometry example, not a working clearance or backlash specification.

On a replacement, the old tip diameter is a poor shortcut. Wear, profile changes, or special clearances affect its relationship to the reference dimensions. If you don't have the original tooth data, compare the surviving areas, the old records, and the mate before your engineer releases the new geometry. Matching the diameters in the example doesn't establish that the two profiles, pressure angles, and mounting conditions will work together.

Your quote needs the data for both members, even if you order only one: internal or external form, the gear module and tooth count (or pitch and tooth count), pressure angle and plane, face width, and any modification. A simplified solid is fine for showing how the hub fits if the tooth drawing gives the shop the form it's responsible for cutting. Your drawing should also show where a profile or axial feature changes and what stock is left for finishing. If the file and the tooth sheet show different versions, resolve that before the cutter and the inspector work to different definitions.

## How should the bore and hub fit the shaft?

The bore centers the gear on the shaft; the seating face or spacer sets how far the teeth sit along it. For gear bore and hub dimensions, your drawing needs the working bore or spline diameter, tolerance and engagement length, plus the mating limits on the shaft. It also needs the hub thickness, the distance from the locating face to the teeth, and how a key, clip, nut, or bolt retains the part or transmits torque. Our [guide to fits and runout on turned parts](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/) explains how to identify those working diameters and shoulders.

A gear with the right bore size can still stop short of the shoulder. A hub corner that catches the shaft fillet or a key that bottoms before the face seats changes the axial position. Your drawing should distinguish relief and assembly clearance from the face that really stops the gear and show the keyway fit, usable length, and orientation where needed. If the housing limits access, the installer also needs to know how to reach the holder and remove the gear later.

The shop making the teeth needs a datum axis and an axial face that represent the mounted part. If the hub or bore is our part of the job and another shop finishes the teeth, we need to know where it plans to locate the gear and which surfaces still need finishing. A pilot used before heat treatment isn't automatically the final axis. Your finished measurements should relate tooth geometry and runout to the bore or other locating surface specified on the drawing.

For an interference gear shaft mounting fit, your designer checks the actual shaft and bore limits, material, temperatures, and assembly method. Where fitting or load changes the geometry or service clearance, check the specified features on the assembled part as well as on the loose gear. A thin web or a working face far from its seat deserves particular attention when it shifts under load. The report should say which state and surfaces the inspector used for face position, runout, or axial clearance so the same check is possible on the next part.

## Which material and heat treatment suit the gear pair?

For a replacement with a known grade and treatment, carry that specification forward unless your engineer has a reason to change it. For a new design or an unresolved failure, custom gear material selection means matching the grade and final condition to the loads at the teeth, shock and reversals, speed, temperature, lubrication, and life required of the pair. The geometry and the shaft fit come into that choice too. A drawing that just says “steel” with a surface hardness leaves the stock form, core, and treatment in question.

If your gear heat treatment requirements include case hardening, specify the grade, where the case and hardness are required, and how and where the checks are made. The core and active flank don't necessarily need the same result. Heat treatment can move the bore or teeth, so the shop needs to know which surfaces to leave stock on and which to finish and measure afterward. Our [material and finish guide](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) explains why the drawing should describe the part as it goes into service.

The hardness report should identify the test location and lot. A reading at an accessible hub surface does not, on its own, document the active flank or core. If a coupon stands in for the gear, the treatment provider needs to show how it represents the part and lot. Your drawing or test instructions should also say where a test mark is allowed, so you don't get a report at the cost of damaging a working surface.

A different stock diameter or grade can change how the shop cuts or treats the part. If the old pair wore early, review the mate's material and condition and the lubricant before choosing a harder replacement. Your designer needs to see how the substitute fits and behaves under the intended loads, and which tests support it. For a trial, keep the actual stock, treatment, and test conditions with the results so you don't release a different route by mistake.

If another shop cuts the teeth, put the locating surfaces and any grinding allowance on the [gear blank order](/resources/ordering/order-gears-made-to-drawing-or-from-a-sample/). Send the same revision to both shops.

## What should the finished tooth inspection report show?

Your custom gear inspection report should show how your gear tooth accuracy requirements were checked on the finished teeth. Under [ISO 1328-1](https://www.iso.org/standard/45309.html), cylindrical involute gear flank classification covers specified deviations for individual gears, including applicable profile, helix, and pitch characteristics. A class from that system can't be carried over to ISO 17485 as if the two standards measured the same features. Your drawing needs the standard, edition, class and characteristics that apply to your gear.

The inspector needs the part ID, sampling plan, measured regions, mounting datum or fixture, and method. Your purchase order should say when you need actual readings or traces, including how to report a modified region or one outside the normal measurement range. A “pass” with no feature list doesn't show what anyone checked, and a measured outside diameter is not a flank report. If a first-article deviation has been approved, it should be identifiable against the reading it affects.

| On the order | On the report |
| --- | --- |
| Tooth accuracy | Standard, edition and class; features, checked regions, methods, and actual readings or required traces |
| Finished bore and hub | Working datums, dimensions, runout or position checks, and fit features |
| Material and treatment | Grade and linked stock or process lot; specified hardness or other test results |
| Tooth form or contact check | Gear ID, regions checked, method, and whether the result is from a component or a mounted pair |
| Assembly fit | Identified mate, center or mounting distance, axial position, conditions, and readings |

An early reading helps the cutter set up; the release reading needs to follow the operations that affect the feature, such as heat treatment, grinding, or coating. Reports should identify those stages so receiving doesn't sign off a prefinish measurement. If a supplier or process changes, agree which checks to repeat on the finished part before the batch moves. The paperwork that follows a gear into service should show which revision and finished condition were inspected, with the mate identified on the mounted report.

## How do you check backlash and tooth contact with the actual mate?

Backlash starts with the specified assembly: the actual gear and mate, the measured gear mating center distance or mounting distance, and how the shafts and bearings are seated. On a bevel adjustment, the shim setting and axial position need to travel with the reading. If the shafts have end float, note where they were held, not just what the nominal drawing says. The inspector needs the agreed load or unloaded state, temperature, and measurement method before comparing a result to the drawing.

Record the angular position for each backlash measurement. If the gap between the teeth narrows elsewhere in the turn, a reading without a position tells you very little. The report should identify the readings at the specified angular positions and whether the procedure measured travel or clearance. A reading that rises and falls over a turn gives you a reason to look at runout or pitch as well as seating before moving the nominal setting.

If a gear meets the gear tooth accuracy requirements and the assembled reading still falls outside the limit, check the bearing seating, spacer stack, and actual shaft position before changing the teeth. Your designer sets the gear backlash requirements with the expected loads, heat, lubrication, and direction of operation in mind.

Your gear tooth contact inspection procedure should say where the mark is expected and identify the mate, mounting position, direction, and test load. A photo helps if it shows which flank was marked and comes with the gear IDs, support conditions, and settings. A bench contact mark describes that test, not how the pair will run hot under load. If you need a running, noise, or load trial, the equipment owner should define the representative setup, method, and protections for it.

After approval, mark whether the two gears must stay as a set, and protect their faces and teeth during handling. Keep any approved adjustment and measured conditions with the service paperwork. If the pair goes into another housing, the fitter should recheck the installed distances and contact where required; the previous shim setting is not a reason to skip the check.

For your next drawing review, send us the finished bore and seating dimensions and identify the tooth data, mate, and measurements you need from the gear specialist. Where acceptance depends on your gearbox, include the mounted check and who will run it before the order goes out.

## Frequently Asked Questions

### When should I choose a bevel gear instead of a spur gear?

A bevel pair is a choice for intersecting shafts; a spur pair is a choice for parallel shafts. The angle, mounting distances, loads, and mate determine which bevel geometry fits your equipment. If the axes are offset in an existing hypoid drive, use the data for that pair. A similar-looking spur or bevel gear from a catalog won't tell you how it seats or where it contacts.

### Is module the only tooth information needed for a custom gear?

No. Module gives part of the size relationship, but the shop still needs tooth count, tooth form, pressure angle, reference plane, face width, and any profile modifications. A helical drawing adds helix angle and hand; an inch-system drawing uses the specified diametral pitch convention. For a repair, compare the released definition with the actual mate rather than assuming matching module means the gears will run together.

### What dimensions matter at the gear hub?

Start with the working bore or spline, shaft fit, and seating face. The hub drawing also needs the location of the teeth from that face, the usable key or spline engagement, retention, and any clearance at the shaft fillet. Check the fit in the finished condition and specify the mounted measurements too where interference or the way the gear is held changes the result.

### Does an accuracy class prove the gear will mesh correctly?

No. A class defines which tooth deviations are allowed under the specified standard and method. It doesn't set your shaft positions, bearing support, or mating gear condition. The finished tooth report should identify what was measured on the gear, and the mounted report should show backlash and contact with the right mate at the specified spacing, axial position, and test conditions.

### How should backlash and tooth contact be reported?

Report each backlash reading at its specified angular position and identify the gear pair, method, center or mounting distance, axial setting, and conditions. A contact photo should name the flank, direction of rotation, and load or setup that produced the mark. Keep both with the fixture or installation details, so another inspector knows whether a changed result comes from a different setup or merits a closer look at the gears.

## Sources

- [ISO: ISO 21771-1 cylindrical involute gears and gear pairs](https://www.iso.org/standard/84949.html)
- [ISO: ISO 17485 bevel gears, ISO system of accuracy](https://www.iso.org/standard/33094.html)
- [LZZ CNC: How to specify fits and runout on turned parts](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/)
- [LZZ CNC: Material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [ISO: ISO 1328-1 cylindrical gears, ISO system of flank tolerance classification](https://www.iso.org/standard/45309.html)
