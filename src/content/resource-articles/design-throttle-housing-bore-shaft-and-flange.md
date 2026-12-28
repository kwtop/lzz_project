---
sourceId: "G26-A2"
category: "technical-guides"
slug: "design-throttle-housing-bore-shaft-and-flange"
title: "Design a throttle housing around the bore, shaft and flange"
seoTitle: "Design a Throttle Housing for Bore, Shaft and Flange Fit"
description: "Define throttle bore and plate clearance, align shaft bearings and actuator mounts, and check flange and bore dimensions after the chosen finish."
published: "2026-12-02"
image: {"src": "/media/product-photography-20261018/p15-1440.webp", "width": 1440, "height": 1080, "srcset": "/media/product-photography-20261018/p15-320.webp 320w, /media/product-photography-20261018/p15-480.webp 480w, /media/product-photography-20261018/p15-800.webp 800w, /media/product-photography-20261018/p15-1120.webp 1120w, /media/product-photography-20261018/p15-1440.webp 1440w", "alt": "Throttle housing model with the actuator cover beside the inlet", "origin": "image-reference", "id": "g26-a2-cover", "caption": "The actuator sits beside the inlet. Its mounting position affects clearance for the connector and wiring."}
sources: ["https://www.bosch-mobility.com/en/solutions/air-management/electronic-throttle-valve/", "https://www.bosch-motorsport.com/content/downloads/Raceparts/Resources/pdf/Data%20sheet_68749835_Electronic_Throttle_Body.pdf"]
---

## Quick Answer

Set the throttle bore diameter tolerance around the clearance the actual plate and shaft need throughout their travel. The nominal plate size alone cannot tell you that. The drawing should locate both shaft supports, the actuator and the flange from the features that position the installed housing. Fit limits apply after finishing, including anodizing or masking. For concentric circles, you can calculate the clearance in one section. For an angled plate rotating inside a tapered bore, check the clearance throughout its sweep. Billet is the default for prototypes if the tool and probe reach the features. A casting is worth comparing at the same finished revision once you have a viable blank and quantity.

## How much clearance does the plate need through travel?

You set throttle plate to bore clearance from a section with the actual plate and shaft in place. A beveled plate at its closed angle does not present the same edge to the bore that you see partway open. If the bore is tapered, relieved or interrupted, show the working bands at the relevant depths, not just a diameter at the mouth. Our [throttle housing geometry and fit reference](https://www.lzz-cnc.com/machined-parts/gallery/custom-cnc-machined-electronic-throttle-body-manufacturer-and-automotive-prototype-supplier/) pairs the bore section with the shaft supports, plate, flange and actuator attachment for that reason.

**Illustrative section, not a design limit:** A round 60.06 mm bore and a concentric 60.00 mm round plate differ by 0.06 mm in diameter. The gap on each side in that plane is (60.06 − 60.00) ÷ 2 = 0.03 mm. Move the center of the plate toward a wall and the gap on that side shrinks even though neither diameter has changed.

To set the throttle bore diameter tolerance for the real part, your designer has to account for the plate profile and installed angle, the shaft axis and its allowed movement, and the shape of the bore along the sweep. Flange tightening and temperature also go into your review where they shift the relative positions. The least clearance might be near a stop or a bore transition, not at the cross section with the smallest diameter. Your drawing should identify those positions and the limits you will inspect there.

Your inspector needs the finished surface state and a way to locate each measuring section from the assembly datums. A reading ahead of a lead-in does not check the working band behind it. If you use a trial fixture, the report should tell you how it finds the shaft axis, which stops and hardware it uses and which part of travel it represents. Proof of function in a powered assembly needs its own procedure and approval.

## How do the two shaft supports stay in line?

The shaft follows its supports, not the center of the bore on the screen. For throttle body shaft bore alignment, tie both bearing seats to the same installed references so a size check on each side does not conceal an offset or tilt. Your section through the shaft should show both seats, the working length, lead-ins and the shoulders that set insertion depth. A bearing that goes too far in can cover a cross hole or leave no room for the retainer even if its bore diameter is fine.

Choose the throttle shaft bearing fit for the bearing or bushing you are going to install. Its material, load, temperature and retention design determine whether the seat needs clearance or interference. Our [guide to fits and runout on turned parts](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/) explains why a diameter check, a form check and a relationship to a datum axis do not replace one another. Measure the bare seats and their position before covering them up; after pressing in a bushing, check the installed size and alignment where the drawing calls for it.

If the tool and fixture permit, we work from a common setup for the related features. Where an actuator wall forces a remount, we need to see how the reference transfers and where the cutter and measuring probe enter each seat. Clamping to a convenient pin is a machining choice. It is not the installed shaft axis unless your drawing makes it so. A size read at the mouth of a shallow-access hole also says little about a step or taper farther in.

A first-article check should connect the loose housing measurements to the fitted shaft and retainers. The installed flange and actuator support go in the trial if they affect shaft alignment. If the design calls for lubrication or seals, or for removal and reinstallation in service, record the actual conditions behind the result. Otherwise you might accept free movement on a bare housing only to find drag when the specified hardware is fitted.

## Will the actuator, drive and connector fit?

On your throttle body actuator mounting, the pilot and mounting face need to put the gear or coupling in the right place relative to the shaft. The mounting bolts can line up with a gear too far inboard or a coupling that cannot seat. Your assembly model needs the actuator, sensor, drive hardware, gaskets and fasteners at their working positions. Show the plane or axis that controls drive engagement, and leave room for any moving hardware throughout the specified travel.

The motor envelope is only part of the space you need; throttle body motor clearance also has to cover the connector and harness. A wall that clears the motor by a comfortable margin might still trap the connector latch or force the harness into a sharp bend. You also need room to insert the mounting screws, reach a tool and remove the actuator in the service direction. Check that with the harness and fasteners you intend to buy, not a block rounded off to the connector's outside dimensions.

The [Bosch Mobility electronic throttle valve](https://www.bosch-mobility.com/en/solutions/air-management/electronic-throttle-valve/) illustrates the role of the electric actuator and position sensor in a controller-driven system. The separate [Bosch Motorsport throttle-body datasheet](https://www.bosch-motorsport.com/content/downloads/Raceparts/Resources/pdf/Data%20Sheet_68749835_Electronic_Throttle_Body.pdf) gives mounting views and identifies its 60 mm version as order number 0280.750.151. That's a catalog size, not a clearance or tolerance for your design. Your actuator and feedback parts need their own mating data on the drawing.

Your inspection plan should include a fitted actuator check when a loose hole pattern does not establish engagement or installation depth. The report needs the mounted face, locators, fastener engagement and clearances, along with the hardware ID. If the design requires moving the assembly under control, the qualified tester needs the right device, calibration and method. A mounted actuator that clears the housing has not passed that operating test.

## How should you call out 6061-T6 and anodizing?

If the design uses 6061-T6, specify the full grade, temper and blank form, plus any traceability you require. We discuss this grade and the effect of stock removal and clamping in our [aluminum machining and stock considerations](https://www.lzz-cnc.com/capabilities/aluminum-cnc-parts/). A different alloy or temper changes what your designer must check for strength, service and the chosen treatment. It is a proposed change, not something to leave to whichever blank happens to be in the rack.

Your finished dimensions determine the throttle housing anodizing allowance, not the other way around. Inward growth reduces the opening in a bore, and a coating edge on a pilot or seal can cause trouble even when the average thickness meets the callout. Our [masking guide for fitted aluminum surfaces](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/) shows how to distinguish the working bore, chamfer and shoulder on a section. Your finisher needs to identify the expected growth and variation for the alloy and process, and where there is room for rack contact.

If your bore must keep its coating, the finisher needs to confirm coverage down at the working depth as well as the growth into the opening. A bare seat is a different choice. Masking it and sizing it after treatment both leave exposed aluminum, but the transition at the shoulder may not end up in the same place. Your drawing needs to give the finisher that boundary; the plug size alone will not tell them how far to keep the coating from the fit.

| Feature | What to put on the released drawing or inspection plan |
| --- | --- |
| Main bore | Size and profile at the working sections, final surface and limits at a mask edge |
| Shaft supports | Seat, effective length and installed or bare condition for each fit check |
| Actuator mount | Plane and pilot, fastener locations, surface condition and any protected face |
| Gasket and mounting flange | Seal land or groove, finished flatness and texture, and restricted coating areas |
| Exterior | Appearance requirements and the locations where rack marks are acceptable |

If a bore or thread is sized after anodizing, the exposed aluminum and any changed edge need your designer's approval before we remove material. A reading before finish helps set up the cut but does not accept the fit. We need to know which parts were coated, which were masked or reworked, and what the final readings show. Keep that information with the stock and part ID if a repeat run must use the same route.

## What does the flange need to locate and seal?

Your face and pilot must let the housing seat fully before you judge the gasket. A coated pilot that is tight at the lead-in, or a shoulder that bottoms early, can hold the flange off the intake. The outside of the housing might look seated while the gasket is unevenly compressed. Show the closest clearance between the pilot, flange and seal in the assembled section, along with the fastener travel needed to pull the parts together.

At the throttle housing gasket interface, use the actual gasket or O-ring and its specified compression, retention and mating surface. A drawing for a groove should define the land and section; a flat gasket needs its seated outline and the surface that supports it. Your throttle body mounting flange flatness and texture apply where the seal works, not just at a spot the probe can reach on the outside. If the flange changes shape as it is pulled down, specify the free or installed condition for the reading and the supports and fasteners that reproduce it.

Your hardware can stop the flange seating too. A washer that rides on a nearby wall will not sit flat, and a stud that enters a passage or hits the plate before fully seating is the wrong installed length for that location. Put the thread engagement, any seal treatment and the socket or wrench access in the same model. That is easier to change before cutting than after the housing has gone through finish.

A flatness result is not a leak test. If the order calls for an air-side check, the tester needs the finished housing, actual gasket and mate, installed fasteners and procedure and pass limit for that boundary. A dimension report and a leak result should both identify the revision and condition. That way a failed seal can be investigated against the surface and assembly it used, not an earlier bare part.

For the [first throttle body housing inspection](/resources/ordering/order-custom-cnc-throttle-body-housings/), state whether the flange is free or bolted to a fixture. A bore measurement in one condition may not explain a sticking plate in the other.

## When does a casting beat machining from billet?

In a billet vs cast throttle housing decision, billet is the straightforward route for a prototype or changing design if the blank supports the work and the bore and cross-holes are reachable. Fixed-angle positioning may be enough for the flange and shaft seats; a continuously changing cutter angle is a different job. Our [five-axis CNC machining capabilities](https://www.lzz-cnc.com/capabilities/5-axis-cnc-machining/) page distinguishes indexed and simultaneous motion and the limits imposed by the blank, spindle and fixture. Fewer remounts are an advantage only if throttle housing tool access lets the cutter and gauge get to the faces that set the fit.

A cast blank is worth pricing when your design is stable enough to justify tooling and the quantity shifts the cost. Compare it to the same finished drawing, with the foundry's blank drawing and machining allowance alongside it. Our [machining review for cast housings](https://www.lzz-cnc.com/resources/technical-guides/what-to-check-before-machining-a-cast-housing/) explains why the blank must contain the finished bore and flange in the drawing alignment. A shifted core can leave too little to clean up on one side of the bore or too little wall after cutting, even when the exterior looks generous.

For billet, price the blank, cutting time, fixtures and final measurements. For casting, add the tooling, first setup from casting locators, incoming blank inspection and what happens if stock is missing or a defect is found after a cut. If you are supplying castings, decide who accepts those blanks and pays for work already done on an unusable one. Any material, integrity or pressure requirements need to follow the actual route and part, not just the housing shape.

A successful billet trial is a good check on the interfaces it shares with a later casting. It does not prove the position of a core, the final cast material or the condition of the sealing surfaces after that route. If changing the section to get a cutter in changes the plate sweep or flange, get that decision released before machining and repeat the affected checks on the actual cast version.

Send us the finished solid and drawing, a section through both supports, the intended plate and actuator, and the proposed material and finish. With a casting, include the blank drawing too. We can review the tool and probe access and what goes in the machining quote while your team sets the installed acceptance and operating tests.

## Frequently Asked Questions

### Can I specify throttle plate clearance using bore diameter alone?

No. Your drawing needs more than a throttle bore diameter tolerance. The plate edge, shaft centerline, bore profile and travel limits determine where the clearance is smallest. A nominal comparison in one plane misses a shifted support or a beveled plate sweeping past a taper. The inspector needs the final finish, mounted condition and the sections and positions you want checked.

### How should opposing throttle shaft bores be inspected?

Measure both supports from the same drawing references. Report the sizes in the working bands and the axis relationships to each other and to the bore and flange. If you check again after pressing in the bearings or fitting the shaft, label those readings as assembled results. The report should show how the housing was supported and which condition controls acceptance.

### Which details matter for an actuator mount?

The actual actuator pilot, face and drive location come first, because mounting holes alone do not set gear or coupling engagement. The layout also needs the sensor, connector, harness bend, fastener access and room to remove the actuator. Check the fitted geometry with the specified parts; have the designated controls team verify operation and calibration if those tests are part of acceptance.

### What should be checked after anodizing a throttle housing?

Check the finished bore, bearing seats, mounting pilot and gasket land where fit or sealing depends on them. Check the mask edge at the chamfer, shoulder or contact track as well as the final dimension. If a later operation exposes bare aluminum or changes a land, the designer needs to accept that surface and the inspector repeats the affected checks.

### Does a billet throttle prototype qualify a cast version?

No. A billet part can show that a shared bore, shaft and flange layout fits. The cast route still has to show enough cleanup stock and remaining wall from the actual blank, along with acceptable material, finishing and geometry. Review the route at the same finished revision and repeat any installation or functional checks that depend on what changed.

## Sources

- [LZZ Precision · CNC machined throttle body housings](https://www.lzz-cnc.com/machined-parts/gallery/custom-cnc-machined-electronic-throttle-body-manufacturer-and-automotive-prototype-supplier/)
- [LZZ CNC: How to specify fits and runout on turned parts](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/)
- [Bosch Mobility: Electronic throttle valve](https://www.bosch-mobility.com/en/solutions/air-management/electronic-throttle-valve/)
- [Bosch Motorsport: Electronic Throttle Body data sheet](https://www.bosch-motorsport.com/content/downloads/Raceparts/Resources/pdf/Data%20Sheet_68749835_Electronic_Throttle_Body.pdf)
- [LZZ CNC: Aluminum CNC parts](https://www.lzz-cnc.com/capabilities/aluminum-cnc-parts/)
- [LZZ CNC: Which aluminum features need masking before anodizing](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/)
- [LZZ CNC: 5 axis CNC machining](https://www.lzz-cnc.com/capabilities/5-axis-cnc-machining/)
- [LZZ CNC: What to check before machining a cast housing](https://www.lzz-cnc.com/resources/technical-guides/what-to-check-before-machining-a-cast-housing/)
