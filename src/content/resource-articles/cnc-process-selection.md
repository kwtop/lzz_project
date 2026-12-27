---
sourceId: "G01-A2"
category: "technical-guides"
slug: "cnc-process-selection"
title: "CNC milling vs turning for custom parts: how geometry guides the choice"
seoTitle: "CNC Milling vs Turning for Fits, Finishes and Drawings"
description: "Choose CNC milling or turning from the working geometry. Define critical tolerances, material, finishes and the records needed for the finished part."
replacesGuide: true
image: {"src": "/media/brand-photography-20261018/guide-process-selection-1440.webp", "srcset": "/media/brand-photography-20261018/guide-process-selection-480.webp 480w, /media/brand-photography-20261018/guide-process-selection-800.webp 800w, /media/brand-photography-20261018/guide-process-selection-1120.webp 1120w, /media/brand-photography-20261018/guide-process-selection-1440.webp 1440w", "width": 1440, "height": 960, "alt": "A turned shaft and pocketed block beside their relevant idle cutting tools", "origin": "image-reference", "position": "50% 45%", "mobilePosition": "50% 45%", "id": "g01-a2-cover", "caption": "A turning tool follows the shaft diameter. An end mill cuts the pocket in the block."}
sources: ["https://www.lzz-cnc.com/capabilities/cnc-turning-service/", "https://www.lzz-cnc.com/factory/", "https://www.lzz-cnc.com/machined-parts/machining-examples/five-axis-machining-multi-face-parts/", "https://www.lzz-cnc.com/machined-parts/machining-examples/turning-then-milling-cylindrical-parts/", "https://www.protolabs.com/services/cnc-machining/cnc-turning/", "https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-3-PLUS-2-READ.htm", "https://www.lzz-cnc.com/resources/technical-guides/preparing-an-impeller-model-for-5-axis-machining/", "https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-holes-cavities-pockets/closed-pockets-or-angles", "https://www.lzz-cnc.com/machined-parts/machining-examples/two-stage-cnc-milling/", "https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/", "https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/", "https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/", "https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/", "https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer", "https://www.lzz-cnc.com/resources/ordering/rfq-checklist/", "https://www.lzz-cnc.com/quote/", "https://www.lzz-cnc.com/resources/ordering/compare-cnc-machining-quotations/"]
---

## Start with the surfaces that locate the part

Turning is usually the first choice for coaxial diameters, such as the two bearing seats on a shaft. Milling suits flats, slots and pockets that control the fit. Many parts need CNC milling and turning in sequence. Take a round blank with three side slots. You can turn the blank first and mill the slots afterward. The drawing has to relate the slots to the locating bore and the seating face. Put tight limits only where they change fit, choose material by load, temperature and moisture, and mark where each finish stops. The inspection report should identify the drawing revision and show how the finished features measured in the condition specified for delivery.

On the three-slot blank, the bore sets the working axis and the seating face sets the axial stop. If you need one slot to face a particular direction, your drawing needs a separate angular reference. A cosmetic outside face gives the clamp something to hold without becoming the origin for a locating bore. If your datum has to be recovered after the part is turned over, put it on a surface that still exists in that state.

## Which features make this a milled or turned part?

How many of the critical features can you cut in one setup? If your critical diameters share an axis, turning is the default, and the slots and flats decide what goes to the mill. The bore and shoulder come off the lathe in one setup. The milling fixture must then locate each slot from those features. At LZZ we decide early which surfaces will locate the part after it leaves that first setup, because that choice sets the second fixture and its cost.

A shaft is the easy case. In turning, the workpiece rotates and the tool forms a diameter, shoulder, bore or other coaxial feature. A block with a rectangular pocket, two mounting feet and a four-hole pattern goes to the mill, where the cutter comes down into the pocket and across the faces while the block is held still. A round bore in that block does not make it a turned part.

If your part needs CNC milling and turning, like a cylindrical housing with a cross hole, you face a different question. The bore sets the working axis, and the cross hole may have to meet a passage at exactly one angular position. A turning center with live tooling drills some of those features without releasing the workpiece. A separate milling setup gives better access or a better cutter, but its fixture must recover the axis and angular origin the drawing uses, or the hole lands a few degrees off. Our [CNC turning capability page](https://www.lzz-cnc.com/capabilities/cnc-turning-service/) covers both routes for cross holes, flats and slots, with their positions controlled from the turned datum axis.

| Feature you need | Route to review | What could change the choice |
| --- | --- | --- |
| Coaxial bore, seat and shoulder | Turning against a common axis | Bore depth, support and which surface defines the installed axis |
| Pocketed block with a bolt pattern | Milling from the mounting face | Cutter clearance, corner radius and the relation of features on other faces |
| Turned body with off-axis holes or flats | Turning with live tooling or secondary milling | Angular positioning, probe access and the features the next setup can locate from |
| Angled face or continuous contour | Indexed positioning or simultaneous 5-axis cutting | Whether tool direction changes during the cut and whether the holder can reach |

Indexed machining turns the part or the tool to a fixed angle before a cut. Simultaneous machining changes the angle while it cuts. If you have an angled drilled hole, it is usually reachable from one fixed position, while a curved passage or an obstructed surface needs its own review of tool, holder and fixture, since the holder and spindle need room as well as the tool tip. We run 8 five-axis machines and 10 CNC lathes in Hangzhou, according to our [factory page](https://www.lzz-cnc.com/factory/), and our [multi-face machining study](https://www.lzz-cnc.com/machined-parts/machining-examples/five-axis-machining-multi-face-parts/) shows how rotary workholding opens access around a part.

<div id="tool-access-and-support" style="scroll-margin-top:120px"></div>

### Can you drill the cross-hole without a second setup?

[LZZ’s turned shaft example](https://www.lzz-cnc.com/machined-parts/machining-examples/turning-then-milling-cylindrical-parts/) shows a separate milling setup. [Protolabs’ CNC turning service](https://www.protolabs.com/services/cnc-machining/cnc-turning/) uses live tooling for features including radial holes and flats. For a shaft with a cross-hole aligned to a flat, live tooling may save a transfer if both features are accessible. If the flat has already been machined, it can locate the shaft in a second setup. Either way, a pin needs a clear path through the hole. Specify its position relative to the shoulder and angle relative to the flat, and include deburring where the drill breaks through into the bore.

### When does the tool need to tilt?

In [3+2 machining](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-3-PLUS-2-READ.htm), two rotary axes set the angle before the linear axes feed. One rotary axis on a four-axis mill can index a sleeve for four holes or rotate during a continuous cut. A [blade passage](https://www.lzz-cnc.com/resources/technical-guides/preparing-an-impeller-model-for-5-axis-machining/) may require coordinated five-axis motion. Model the jaws too. They can hide the underside of the work even if the cutter clears the blades.

For a [deep pocket](https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-holes-cavities-pockets/closed-pockets-or-angles), opening width and corner radius limit usable cutter diameter. A round end mill leaves a radius even on a five-axis machine. If a square mating corner fouls it, a local relief may help, subject to design approval. A [second milling setup](https://www.lzz-cnc.com/machined-parts/machining-examples/two-stage-cnc-milling/) may cost less on a short run than a dedicated fixture.

## Where is a tighter tolerance worth paying for?

Tighten the dimension that changes function when it moves, and leave the rest on the general tolerance. A locating bore ties the part to its installed axis. A shoulder positions another part along that axis. The width of a clearance pocket may only count where a cable passes. Spend your measuring budget on results that decide whether the part assembles or works.

On a milled housing, a lid binds when the locating recess is too small for the lid's boss or when the seating face distorts. Check the recess diameter and the flatness of the seating face separately against the drawing. A large outside diameter on the housing will usually take more variation than the shallow register the lid seats in. Each feature's machining and inspection should follow its own functional limit, and our [drawing requirements guide](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/) ties those limits to the features that locate and support the part.

**Example:** A finished bore is allowed from 20.020 to 20.040 mm and a mating pin from 19.985 to 20.005 mm. The minimum diametral clearance from size alone is 20.020 minus 20.005, or 0.015 mm. The maximum is 20.040 minus 19.985, or 0.055 mm. Those two numbers are what the accepted sizes permit. Position, straightness, form, temperature and finish still decide whether a long pin entering several supports slides freely.

That arithmetic gets you a better quote than a blanket request for tight tolerance CNC machining. If you need 0.015 mm of clearance over a working length, the inspector must know where along the bore to measure and whether the size applies after treatment. And a diameter measured at the easy end of the bore says nothing about the section where the pin works.

The cost of tighter CNC machining tolerances comes from tool changes, slower methods, more handling and longer measurement. If the shop turns the bore and mills the slot in a second setup, it usually costs more to control their relative position than it would in a single setup. A flexible wall needs support during cutting and an agreed free or supported measurement afterward. Our reference is ±0.01 mm on selected features and ±0.005 mm on reviewed critical dimensions, as our [factory page](https://www.lzz-cnc.com/factory/) shows. An extra decimal place alone does not say what you want to improve, so send the intended fit and we quote the work that holds it.

## When should you choose metal over plastic?

Start with metal for a part that locates a precision assembly under sustained load, where stiffness, temperature and dimensional stability come first. Choose an engineering plastic for a sliding, insulating or corrosion-exposed part once the grade and operating conditions fit. The drawing should name a grade and condition that can handle the actual loads, chemicals, temperatures and assembly limits.

For an equipment enclosure, weight may favor aluminum. Frequent washdowns or a particularly corrosive environment may favor stainless steel. Aluminum alloys and tempers vary in strength, treatment response and availability, and the suitability of stainless steel depends on the alloy, surface finish and cleaning chemicals. Our [CNC turning capability page](https://www.lzz-cnc.com/capabilities/cnc-turning-service/) lists 6061 and 7075 aluminum with the temper specified, and 303, 304 or 316L stainless. We machine both groups and review stock, finishing and interfaces through our [materials and finishes guide](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/).

A machined polymer can provide electrical insulation or a low-friction sliding surface. Acetal, nylon and PTFE differ in stiffness, moisture response and load behavior. Temperature changes the clearance between mating parts. In a polymer that absorbs water, moisture can change it further. Our [plastic measurement guide](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/) gives an example with an assumed expansion coefficient of 100 × 10⁻⁶ /°C: a 100 mm dimension grows about 0.10 mm over a 10°C rise, and a 400 mm one about 0.40 mm. Put the stock form, grade and any conditioning on the order, since a part measured warm off the machine may fail at a cooler receiving dock.

Long, thin sections need care in any material: removing one side of a large stock shape changes how the remaining section sits, and a clamp that squeezes a polymer sleeve changes the apparent bore while the part is held. The machinist will point out which geometry is vulnerable. You, as drawing owner, decide whether the requirement applies to a free part, a supported part or an installed one, and that choice moves both your price and the acceptance check.

Before you accept a material substitution, check what else changes: temper, filler, cleanliness, treatment, dimensional stability and any regulatory requirement tied to the grade. "Equivalent plastic" on a drawing gives the supplier nothing to prove the fit against. If you are open to alternatives, list the characteristics that are fixed and we will price any proposed alternative on its own line.

## Where should a surface treatment stop?

One panel can need three different finishes. A textured outside panel needs consistent color and appearance. A fitted bore needs its size checked after treatment or a defined mask. A grounding face needs bare metal and protection in the pack. A blanket finish callout would leave the shop with conflicting requirements.

Aluminum anodizing shows why the boundary has to be drawn. The coating builds on any bore or thread where you need another part to fit. Our [anodizing and masking guide](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/) shows how to mark where the finish ends on a bore, contact pad, thread or seating face. It also gives an illustration: a process assumed to add 8 micrometers outward on each side of a coated bore closes the opening by about 16 micrometers. In the pin example above, that is more than the 0.015 mm minimum clearance: a bore cut to 20.020 mm before treatment ends near 20.004 mm and no longer accepts a 20.005 mm pin. The finished bore is 0.016 mm below its lower limit, with 0.001 mm of diametral interference against the largest pin.

Mark the areas to mask on the drawing. Give the anodizer the coating type, required film thickness and any other masking requirements for the machined part. A finished fit is then either measured against its limit after treatment or kept on a masked surface with its own acceptance method. For stainless steel, the grade and environment help determine whether passivation or electropolishing is appropriate. A brushed finish controls appearance and grain direction. A surface roughness requirement describes measured texture on a defined surface. Brush direction on the outside does nothing for a gasket that has to seal on a clean land.

Your finish drawing marks the cosmetic zones and leaves room for unavoidable contact points on a hidden surface. If the finisher must hang or touch your part during treatment, agree those points before production. On a panel with a continuous edge seal, a contact mark moved a few millimeters onto the seal track is enough to fail the assembly.

We price finishing with machining when both are on the order. If another company applies the finish, agree who will do the work and who will check the final dimensions. Both reports should identify the operation and the condition of the part at inspection.

## Which file tells the machinist what to make?

Send both a STEP model and a controlled drawing, unless your company releases parts by model-based definition. A STEP model shows surfaces and clearances in three dimensions and can include the stock envelope. The controlled drawing gives tolerances, threads, datums, finish, special processes and the required inspection state. A geometry-only file leaves the shop guessing about tolerances. Some projects use model-based definition with governed product manufacturing information, and NIST's [STEP File Analyzer and Viewer](https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer) documents support for that geometric and PMI data. Either way, you decide which released file or dataset governs.

Your file list ties each part number to its model and drawing version, with the units, the document that wins a conflict, the quantity and anything released only for a trial. Screenshots are fine for pointing at a concern, but they lose dimensions. If your PDF lets a slot run to 8 mm and a newer model shows it at 9 mm, you decide which one goes to production. Leave it open and each supplier prices a different slot.

Once work has started, CNC drawing revision control becomes a shop-floor issue. You need to know which blanks were cut to the old version, which new part goes into the assembly and whether the shop can still finish anything already in process. A revised seal or thread requirement may change the tool, the material and the inspection paperwork. The order should say where the revised definition takes effect and whether you want another sample, and our [RFQ checklist](https://www.lzz-cnc.com/resources/ordering/rfq-checklist/) has a place for each of those.

Your first drawing does not need to settle every commercial question. It does need to separate open requirements from released limits. Your engineer can flag a pocket radius or a masking detail as under review and ask us for manufacturing comments.

## What should a CNC part inspection report trace?

Could your receiving inspector reach the same decision from the report alone? For a critical bore, that means the feature label, specified limit, measured result, method and measurement condition. Sampling gets its own entry: a first-article check and 100% inspection of every shipped part are different jobs, and either one can go on the order. Our [factory inspection page](https://www.lzz-cnc.com/factory/) lists CMM, height gauges and optical measurement, and describes how we agree the features, sample quantity and reporting for each part.

Material traceability links each piece to the stock that arrived and was cut. If you need a lot or heat number, say how that link survives when stock is cut, mixed into a production run or sent out for finishing. You want the certificate to identify grade, condition and lot, and the shipment paperwork should tie them to the pieces in the box. A finish certificate names the treatment and the batch it covers.

Your first-article plan separates the measurements that approve the part from the tests your assembled equipment still needs. A CMM result shows a measured relationship to a datum. Gasket compression or free movement under load needs its own check. We include the agreed dimensional reports in the quote, while a representative assembly check needs your mating hardware and a defined method.

When your part is ready for review, send the model, controlled requirements, intended material and the interfaces that decide acceptance through our [drawing inquiry](https://www.lzz-cnc.com/quote/). Add a marked-up pair of mating parts and the report you expect, and we will price the work and say which step of the CNC milling and turning route needs a closer look. With the process and final checks fixed, every offer can be priced on the same drawing and delivery basis, and our guide to [compare CNC machining quotations](https://www.lzz-cnc.com/resources/ordering/compare-cnc-machining-quotations/) shows how to read them line by line.

## Frequently Asked Questions

### Does a round bore mean the whole part should be turned?

No. Turn the part when its important features share one axis, as on a shaft or sleeve. A part with a round locating bore and side slots can start on the lathe and move to the mill for slots the turning setup cannot reach. A block with flat mounts, a pocket and a round bore is milled, with the bore finished to hold its size and position. Specify an angular reference if a flat or cross-hole must line up with another feature.

### Which dimensions can stay on the general drawing tolerance?

A clearance face can usually stay on the general tolerance if the full range still leaves room for assembly. Reserve tighter limits for fits, moving contacts, seals and alignment. A tighter limit can add operations and measurement time to the price. For the features you do tighten, state the datum, the allowed size or location and the condition at final inspection, so the supplier knows where the extra work and measurement go.

### Is a machined plastic part interchangeable with an aluminum one?

No, not as a straight swap. A plastic substitute has to meet the aluminum part's load, environment and dimensional requirements, and stiffness, heat, moisture, wear and support all change the fit or the assembly load. Name the polymer grade and stock condition, then agree the temperature and support for measuring the finished part. Matching dimensions on the workbench is the first check, not the approval.

### Can I leave a fitted bore uncoated while the outside is anodized?

Yes, if the anodizing process can mask it and the drawing gives the final size and the masking boundary. Show the extent of the mask, where a transition is allowed and the limit the bore must meet after finishing. A deep recess, small thread or contact pad needs its own review. Set the inspection condition before the supplier quotes, or each shop prices a different bore.

### Will a STEP file give me a dimensional report?

No. A STEP model carries geometry and sometimes released manufacturing information, while the dimensional report records measured results against the governing requirements. For a report, the supplier needs the tolerances, the features to check, the sampling and the part or sample identity. Link the results to the same revision and batch as the order, so receiving knows it is checking the same condition.

## Sources

- [LZZ Precision: CNC turning service](https://www.lzz-cnc.com/capabilities/cnc-turning-service/)
- [LZZ Precision: Factory and quality](https://www.lzz-cnc.com/factory/)
- [LZZ Precision: Five-axis machining of multi-face parts](https://www.lzz-cnc.com/machined-parts/machining-examples/five-axis-machining-multi-face-parts/)
- [LZZ Precision: Critical features on a CNC drawing](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
- [LZZ Precision: Material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [LZZ Precision: Why machined plastic parts need defined measurement conditions](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/)
- [LZZ Precision: Which aluminum features need masking before anodizing](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/)
- [NIST: STEP File Analyzer and Viewer](https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer)
- [LZZ Precision: CNC machining RFQ checklist](https://www.lzz-cnc.com/resources/ordering/rfq-checklist/)
- [LZZ Precision: Request a quote](https://www.lzz-cnc.com/quote/)
- [LZZ Precision: How to compare CNC machining quotations from China](https://www.lzz-cnc.com/resources/ordering/compare-cnc-machining-quotations/)
