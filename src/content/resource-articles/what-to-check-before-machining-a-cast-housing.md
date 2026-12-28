---
sourceId: "G08-A2"
category: "technical-guides"
slug: "what-to-check-before-machining-a-cast-housing"
title: "Machining a cast housing: allowance, clamping and bore fits"
seoTitle: "Casting Machining Allowance for Housings and Bores"
description: "Check cast housing allowance, core shift and clamping before cutting. Define bearing and seal requirements, heat treatment and final inspection evidence."
replacesGuide: true
image: {"src": "/media/guide-industrial-20261228/cast-housing-1200.webp", "width": 1200, "height": 900, "srcset": "/media/guide-industrial-20261228/cast-housing-480.webp 480w, /media/guide-industrial-20261228/cast-housing-800.webp 800w, /media/guide-industrial-20261228/cast-housing-1200.webp 1200w", "alt": "Central bore and surrounding ribs in a cast housing", "origin": "image-reference", "id": "g08-a2-cover", "caption": "The central opening leaves different amounts of metal around the bore if the casting core shifts."}
sources: ["https://committee.iso.org/standard/77952.html?browse=tc", "https://www.lzz-cnc.com/machined-parts/gallery/custom-cnc-machined-castings-transmission-housings-pump-bodies/", "https://www.sfsa.org/subject-areas/education/ordering-steel-castings/", "https://www.lzz-cnc.com/machined-parts/gallery/oem-precision-cnc-machined-casting-housing-structural-enclosures/", "https://www.lzz-cnc.com/capabilities/casting-machining/", "https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/", "https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1", "https://alcasttech.in/case-studies/gravity-cast-pump-bodies/", "https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/", "https://www.lzz-cnc.com/factory/", "https://www.lzz-cnc.com/factory/#workshop", "https://www.lzz-cnc.com/resources/ordering/machined-prototype-approval-checklist/", "https://www.lzz-cnc.com/quote/"]
published: "2026-11-01"
---

## Will the cutter reach metal all the way around the bore?

A cast opening can be smaller than the finished bearing bore and still leave a patch of cast skin on one side. The casting machining allowance that matters is the least metal available anywhere around the bore with the housing on its intended supports. Plot the measured opening and the finished bore on the same section. Check how much metal the cutter can remove at the tightest point and how much wall will remain beside it. Then decide how to hold the flange during cutting and how to check the bearing and seal fits after release.

<div id="blank-and-finished-part" style="scroll-margin-top:120px"></div>

## As-cast vs. machined surfaces on the housing drawing

The foundry leaves extra metal wherever the shop needs to cut a surface to size, position or finish. Bearing seats, mounting pads and gasket lands usually need that allowance. A rib or an outside wall can retain its cast surface if it meets the limits for clearance, appearance and soundness. Mark the as-cast and machined surfaces on a matched pair of drawings or controlled models. Include minimum finished wall thicknesses and the areas available to support the blank before the first cut.

A finished model alone gives the shop no way to judge how much the cast surfaces can vary. [ISO 8062-3:2023](https://committee.iso.org/standard/77952.html?browse=tc) covers general dimensional and geometrical tolerances and machining allowance grades for castings with ± tolerances on indicated dimensions. If you use that system, specify the applicable grades and any local limits. If a purchase form asks for a “casting machining allowance tolerance,” clarify which dimension it controls. How far can the actual cast surface vary from its nominal position? Specify the target stock and the permitted variation separately. Agree both with the foundry for the alloy, process, casting size and surfaces that need a full cut.

Our [transmission housing and pump body example](https://www.lzz-cnc.com/machined-parts/gallery/custom-cnc-machined-castings-transmission-housings-pump-bodies/) shows a central opening surrounded by ribs. Locating the housing on a different set of pads can change where the bearing seat falls relative to the mounting faces. The [Steel Founders’ Society of America](https://www.sfsa.org/subject-areas/education/ordering-steel-castings/) explains how to identify machined areas and locating points on a steel casting order. Its guidance on stock for steel cannot establish an allowance for an aluminum housing.

<div id="cast-versus-billet-scope" style="scroll-margin-top:120px"></div>

### Could the same housing be machined from solid?

For a new pump or gearbox, compare a near-net casting with a billet on the same finished drawing. Trace each internal passage from end to end. A cutter may reach the outside profile easily yet have no way to form a curved passage that a foundry can cast around a core. Once both designs meet the functional requirements, compare sourcing, tooling and machining costs at the quantity you need.

<div id="incoming-blank" style="scroll-margin-top:120px"></div>

## Can the shop release this blank for machining?

Check the casting identifier, drawing revision, alloy, supplied condition and lot records. Set a sample on the proposed contacts and measure the actual blank at the locations listed in the purchase plan. Record which pads or datum targets you used. Sections through the bearing, outer wall, flange and critical passages will show shortages that a comparison of nominal models can miss.

<div id="casting-incoming-decision" style="scroll-margin-top:120px"></div>

### What to record at receiving

| Finding | Next step | Record |
| --- | --- | --- |
| The blank meets the incoming criteria, including local stock and wall limits | Proceed under the first-piece plan | Blank ID, locating points and measured sections |
| A bore or wall falls outside the approved geometry | Hold for rejection or an approved change | Affected feature, measurements and decision |
| A repair or material indication needs review | Refer to the purchase criteria and the designated engineer | Location, permitted action and required recheck |

If you supply the blanks, agree who inspects them, replaces unusable pieces and covers work already done when a hidden defect appears. When the shop buys the castings, the foundry still needs the blank revision that goes with your finished drawing. A trial blank lets both parties check the support points and stock distribution before repeat deliveries.

<div id="core-shift-and-stock" style="scroll-margin-top:120px"></div>

## How much stock does core shift leave?

Hold the finished axis in its specified position relative to the flange and mounting pattern. A best-fit overlay can make the opening look centered by moving that axis. Even a small move may change where the shaft sits in the assembly. Only the design owner can approve a change to the required position.

For circular sections with parallel axes, subtract the cast diameter from the finished diameter, divide by two, then subtract the center offset. The result is the least radial stock in that section. These examples assume ideal circles and illustrate the geometry only.

| Cast opening and finished bore | Radial stock with coincident axes | Stock on the thinnest side after a shift |
| --- | --- | --- |
| 49 mm opening, 52 mm bore | (52 − 49) ÷ 2 = 1.5 mm | A 1.1 mm shift leaves 0.4 mm. A 1.7 mm shift leaves a 0.2 mm shortfall. |
| 38 mm opening, 40 mm bore | (40 − 38) ÷ 2 = 1 mm | A 0.8 mm shift leaves 0.2 mm. A 1.2 mm shift leaves a 0.2 mm shortfall. |

In the first example, 0.4 mm is all the cutter has to work with on that side. Whether it can remove the entire cast skin depends on the local surface, the required cleanup cut and any variation still to account for. Where the opening extends 0.2 mm beyond the finished circle, there is already a void where the drawing calls for metal.

For the casting machining allowance review, give each measured section an identifier. Show both axes in one coordinate system, the actual cast profile, the finished cut line, the minimum cleanup required and the wall left beside the nearest passage or outside face. Check along the bore as well. A tilted core can leave ample stock at the entrance and a shortage at the far end. Record the decision on this blank separately from changes the foundry might make to future lots.

If your foundry supplies the blanks, include the incoming acceptance limits in the [finish machining RFQ](/resources/ordering/quote-customer-supplied-casting-machining/). Agree who replaces a casting that cannot clean up at the specified bore size.

## How can you clamp the housing without bending it?

The first question in casting machining fixture design is where the blank can sit reliably across an entire lot. Start with the casting drawing and the variation the foundry allows. Put supports close to the cutting forces and apply clamps over stiff, supported areas. A broad cover flange, thin web or tall boss can bend under a clamp. On our [cast structural housing](https://www.lzz-cnc.com/machined-parts/gallery/oem-precision-cnc-machined-casting-housing-structural-enclosures/), the ribs offer room for supports clear of the tool path into the deep cavity. Check holder clearance and make sure the inspection probe can reach the bottom too.

If the casting rocks, look for a draft angle, a flash line or the stub of a gate under a contact. Tightening the clamp can flatten the flange temporarily. The cutter then machines a flat face that bows as soon as the operator releases it. A dimensioned locating pad on the blank drawing tells the foundry what to protect during trimming, cleaning and handling.

Mark lifting restrictions, cosmetic areas and places where clamps would damage a working surface. Specify whether handling lugs stay or come off. In our [casting machining service](https://www.lzz-cnc.com/capabilities/casting-machining/), we can leave ribs and outer faces as cast where the drawing permits. If a later cut removes a locating pad, establish a replacement reference first.

To see how much clamping distorts a cast housing, measure the same wall on the first piece before and after releasing the clamps. Check again after heavy roughing on one side if the housing moves as stock comes off. For acceptance, use the free state, defined supports or bolted condition on the drawing. Record the support locations and fastening conditions so receiving can repeat the check even if production uses a different fixture from the prototype.

<div id="datum-transfer" style="scroll-margin-top:120px"></div>

## Which cuts locate the bearing seats and mounting faces?

Machining the mounting face first can give the next setup a stable base. A pilot can center the casting, and a separate locating hole can set its angular position. Leave stock for later cuts and identify the references the operator will use after turning the housing over. Temporary cast contacts may disappear entirely by final inspection.

In casting bore machining, a pair of bearing seats poses a particular problem. The shop must hold the spacing and alignment the shaft needs. Both seats can measure within diameter limits while their axes disagree. If the shop finishes a bore before cutting the cover face, the next fixture must recover the relationship between them. List which features share a setup and which need a fresh alignment.

| Stage | Reference to agree | Evidence to keep |
| --- | --- | --- |
| Incoming layout | Cast targets aligned to the finished geometry | Local stock, expected shift and remaining wall at critical sections |
| First machined reference | Face, pilot or other feature available in the next setup | Position of the first cut relative to the blank |
| Final bore and face machining | Drawing datums that relate the working surfaces | Size, position and form in the specified condition |
| Final acceptance | Agreed supports after all relevant treatments | Report linked to part, drawing, lot and final surface condition |

Our [guide to critical drawing features](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/) explains how to choose datums from the assembly. For a split housing, specify whether to check each half separately or measure the bores with the halves bolted together. A coordinate measuring machine (CMM) needs access to the relevant surfaces. Measure a hidden step before fitting an insert, and plan how to check burr removal and cleanliness where passages intersect.

<div id="interfaces-and-checks" style="scroll-margin-top:120px"></div>

## What does the gasket actually touch?

Outline the sealing band on the flange drawing. Show how the bolt pattern and locating features bring the mating faces together. A rigid flange with a compressible gasket and a cover with an O-ring groove can require different flatness and texture limits. Ask the design engineer or seal supplier for the limits that apply to the installed joint.

On a machined casting, flange flatness describes the overall shape of the face. A flange can feel smooth and still bow between bolts. The [ASME B46.1 surface texture reference](https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1) distinguishes roughness, waviness and lay. A single Ra value leaves the direction of the tool marks open and can miss a scratch crossing the sealing band.

### What does a pump body inspection include?

For the ribbed pump body above, LZZ reviews stock at the opening and mating faces, then agrees which positions to measure from the finished datums. In [Alcast’s gravity die cast pump body case study](https://alcasttech.in/case-studies/gravity-cast-pump-bodies/), the shop air-gauges the shaft or seal bore on every piece and arranges leak testing through a specialist when the drawing requires it. These examples describe different checks. A bore diameter reading alone cannot tell you whether the shaft axis lines up with the volute.

If the pump needs all three checks, request separate results for bore size, axis location and leak tightness. Specify the hardware fitted for the test, medium, conditions, acceptance limits, responsible party and report. Confirm the scope in the quotation. Neither example establishes a testing schedule for another housing.

### What if machining exposes porosity?

The design owner sets the allowable indications and examination method for each zone. Hold the part before cutting deeper to investigate. That extra cut could use up the last stock on a bearing seat.

| Finding | Decision | Record |
| --- | --- | --- |
| Mark outside a mating area | Apply the specified visual or inspection criteria | Location, extent, blank ID and applicable requirement |
| Indication on a bore or seal land | Assess fit, contact and remaining wall | Marked feature, readings and further examination |
| Suspected defect in a pressure boundary | Follow the specified test plan and engineering decision | Method, limits and area tested |
| Proposed repair | Obtain approval for the repair and subsequent checks | Procedure, affected area and reinspection results |

Mark the transition from a painted exterior to a bare seal land or locating register. Our [material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) covers protected areas. Specify masking, when to measure the finished flange and whether the gasket and fasteners must be in place.

## Should you specify casting heat treatment before machining?

Name the casting alloy and its condition on arrival. A heat-treated aluminum housing and a steel casting can call for different stock, tooling and surface finishes. Link the material certificate and any specified hardness results to the foundry lot.

When the design permits either sequence, treating the casting first usually simplifies the work. The shop can check hardness and lay out the treated blank before cutting. If treatment follows roughing, allow for movement and leave stock for each finishing pass. Specify when to finish and measure a close-fitting bearing bore. Recheck both the seating points and the available stock after any operation that could move them.

Changing the alloy or treatment requires engineering review. Strength, corrosion resistance, contact behavior, relative movement and finish can all change. Record the affected lots, dates and approved drawing revisions. A change of foundry or process also warrants a fresh fixture and allowance review before quoting, even if the painted parts look identical.

Our [Hangzhou factory](https://www.lzz-cnc.com/factory/) has 8 five-axis machines and 10 CNC lathes among 40+ machining and support units, with CMM inspection on site. To check whether a housing fits the [workshop equipment](https://www.lzz-cnc.com/factory/#workshop), include the blank dimensions, weight and space needed for supports and tool access.

<div id="casting-release" style="scroll-margin-top:120px"></div>

## Which records travel with the finished housing?

For casting machining, material records should link each housing to the foundry lot, blank revision, alloy, supplied condition and finished drawing. For heat treatment and outside operations, record the process, batch and sequence. A revised blank may have an extra rib even when every finished diameter stays the same.

For customer-supplied castings, send a manifest identifying lots and pieces that need extra checks. Carry those identifiers through machining, part marking and packing. List approved exceptions on the relevant records so receiving can hold one group without delaying an unaffected lot in the same shipment.

Keep the incoming layout, first contacts, minimum walls, final datums, protected areas and approved repairs with the [first-article approval](https://www.lzz-cnc.com/resources/ordering/machined-prototype-approval-checklist/). Identify the sample and checks, agree on production sampling and name who can approve deviations. Update both drawings for approved changes before the next order.

Separate process readings from release measurements. After coating, check the final dimensions on both sides of the mask edge around a bore, seal land or grounding contact. Record the method, datums, support condition and measurement stage. Send the blank and finished drawings, quantity, material condition and report requirements with your [casting inquiry](https://www.lzz-cnc.com/quote/).

## Frequently Asked Questions

### Does every cast surface need machining?

No. Ribs and exterior walls can stay as cast if they meet the specified clearance, appearance and soundness requirements. Mark the surfaces that need a cut for fit, position, texture or flatness so the foundry can leave stock there. If a rib doubles as a fixture support, specify the condition of the contact area even when it stays as cast.

### Can machining always correct core shift?

No. Machining can absorb a shift only if every affected area has enough metal for cleanup and the minimum finished wall. Where stock runs out, hold the blank for replacement or an approved engineering decision. Moving the bore can put the shaft out of line with its supports. Extra stock on the opposite side cannot fill a gap.

### Why did the flange move after unclamping?

The clamp may have pulled it against an uneven support. Uneven stock removal can also change the shape. If the flange springs back each time you release it, check the contact beneath each clamp before adjusting the cut. Compare measurements before and after release at the same points, then repeat the acceptance check under the restraints specified on the drawing.

### Does a sealing flange need both flatness and roughness limits?

Usually, yes. Flatness controls overall form and roughness controls fine texture. The seal may also require limits on tool-mark direction, scratches and exposed pores. Apply those requirements to the actual contact band in its final condition. A roughness reading from the outer edge of a wide flange may tell you very little about the narrow strip under the gasket.

### Should I inspect before or after heat treatment and coating?

Both. Check early enough to leave usable finishing stock. For example, a coating that extends past a mask line can interfere with a locating fit even when the bore measured correctly before coating. For release, verify affected features after the last operation that can change them. Identify the sample, setup and operation for each set of bore, bolt pattern or seal measurements.

## Sources

- [ISO 8062-3:2023, casting tolerances and machining allowances](https://committee.iso.org/standard/77952.html?browse=tc)
- [LZZ Precision, transmission housings and pump bodies](https://www.lzz-cnc.com/machined-parts/gallery/custom-cnc-machined-castings-transmission-housings-pump-bodies/)
- [Steel Founders’ Society of America, ordering steel castings](https://www.sfsa.org/subject-areas/education/ordering-steel-castings/)
- [LZZ Precision, cast housings and structural enclosures](https://www.lzz-cnc.com/machined-parts/gallery/oem-precision-cnc-machined-casting-housing-structural-enclosures/)
- [LZZ Precision, machining of castings](https://www.lzz-cnc.com/capabilities/casting-machining/)
- [LZZ Precision, critical features on a CNC drawing](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
- [ASME B46.1-2019, surface roughness, waviness and lay](https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1)
- [Alcast, gravity die cast pump bodies](https://alcasttech.in/case-studies/gravity-cast-pump-bodies/)
- [LZZ Precision, material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [LZZ Precision, factory and quality control](https://www.lzz-cnc.com/factory/)
- [LZZ Precision, first articles and prototype approval](https://www.lzz-cnc.com/resources/ordering/machined-prototype-approval-checklist/)
- [LZZ Precision, request a quote](https://www.lzz-cnc.com/quote/)
