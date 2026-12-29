# Specifying a billet intake manifold for machining

## What should I send for a machining quote?

Send the shop the complete intake manifold runner geometry and plenum cavity, with the head, throttle body and seals in place. Name the planes that bound the plenum and deduct the volume of the baffle and other hardware between them. A one-piece body is simpler if the cutter, holder and probe can reach the critical surfaces. Otherwise, split it where you can locate, seal and inspect the joint. Specify the alloy, temper and final fits. Say which parts, assembly work and tests the price should cover.

## What should the runner and plenum model show?

A view down the port can hide a sharp turn behind an injector boss. Model the intake manifold runner geometry as continuous internal surfaces. Section the tightest bend to show the transition, minimum wall and cutter entry. Two runners with identical openings can blend into the chamber quite differently. Show both transitions in the model. An exterior photo alone leaves the shop guessing.

Put the throttle face and runner-entry planes in the model if those are the agreed boundaries of the plenum. Whatever projects into that region, including a baffle, sensor tip or fitting, displaces some of the air space. For an intake plenum volume specification, your nominal CAD volume should give the units, the hardware state and the model revision. Our [billet aluminum intake plenum reference](https://www.lzz-cnc.com/machined-parts/gallery/custom-billet-aluminum-intake-plenum-manufacturer-and-high-performance-tuning-parts-supplier/) shows the sections we need to see around the chamber, supports and port transitions, as well as where cleanliness needs to be specified before closure.

**CAD volume example.** The region from the throttle plane to the runner entries measures 3.00 L before the fitted baffle. With a baffle displacing 0.08 L and no other hardware occupying that region, the net modeled volume is 3.00 − 0.08 = 2.92 L. This calculation gives no flow data. Move a measuring plane or leave the baffle out of the model and you are calculating a different volume. Use the same definition if a later design is compared against this one.

Is that number a design target or a measurement you expect on the delivered part? For the latter, agree on the method and acceptance range for that configuration. Equal volumes do not guarantee equal runner flow. Mark the local profiles, minimum walls and surface textures to measure. If a cutter needs a larger corner radius, have the designer approve the new passage shape before changing the model. Even a small concession can change the geometry under comparison.

## What locates the ports on the actual cylinder head?

The head face seats the manifold, but something still has to locate it in the plane of that face. If the design uses dowels or a register, tie the port profiles and the intake manifold flange bolt pattern to those locators. Clearance holes leave room for the manifold to shift before tightening. Our [drawing guidance on datums and working interfaces](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/) explains why a drawing has to distinguish a locating feature from a hole that just admits a bolt.

For intake manifold port alignment, the actual head and gasket are your references. Two heads can share a bolt pattern and have different opening heights, contours or angles. A head that has been surfaced also needs to be represented by the right drawing or approved mating part. Use an oriented section when the left and right sides differ. A mirrored view without a side label sends the shop looking for a port offset on the wrong bank.

At each opening, the drawing needs to show the head, installed gasket and manifold together. Your designer sets the permissible shift and the limit on any lip where the flow crosses the joint. If the gasket opening is the only thing dimensioned, the shop has no way to tell whether the runner is aligned to the head or simply hidden behind the gasket. An adjustable interface needs a defined assembled position that the inspector can reproduce, not just a slot length. For intake manifold port matching, record the revision of each part used in the trial fit and any changes to the port profiles.

The studs, washers and tools take up space too. A thick flange might leave too little thread engaged on the specified fastener, or a nearby runner might stop the socket short of the bolt. The same view should show where you need access to install and remove the hardware. At the throttle end, repeat the fit check with the actual body, adapter, seal, connectors and brackets shown at their installed angles. Clearing the head tells you nothing about a connector blocked by the next assembly. Allow for the full travel of the throttle linkage.

| Interface | Drawing reference | Acceptance check |
| --- | --- | --- |
| Head and runners | Port profiles, datums and gasket | Port position and intake manifold sealing face |
| Throttle body flange | Opening, pattern and orientation | Clearance through full travel and seal contact |
| Injector or auxiliary port | Hardware and retention details | Seat dimensions and specified functional test |
| Split joint | Locators, fasteners and seal | Alignment and seating when tightened |
| Internal passage | Profile and local texture | Measurements before closure |

## What can you machine in one piece?

To assess intake manifold internal tool access, draw the cutter, holder and fixture in section through the tightest branch. The cutting edge may reach the blend on paper while the holder fouls the wall. A clamp can block the probe on the same setup. Keep the manifold in one piece if you can machine and inspect the full profile through the openings. Show the outer shape too, so the shop can plan protected clamping faces, extra setups or temporary stock.

If the single-piece route fails that check, we compare the same section with a proposed split billet intake manifold. Our [plenum chamber and machining-access example](https://www.lzz-cnc.com/machined-parts/gallery/custom-billet-aluminum-intake-plenum-manufacturer-and-high-performance-tuning-parts-supplier/) describes planning 5-axis surfacing with the chamber open, then identifying any faces or ports that need a final cut after closure. The open side gives a shorter cutter and a probe a better route into the chamber. The extra joint adds cost and needs locating and sealing.

Bolts hold the pieces together. The register or dowels should put them in position. On the split section, show the locating geometry, seal, fastener access and the limit on a step in the passage. Have the designer release any change to the intake manifold runner geometry needed to make the seam machinable. If the halves line up on the bench but shift as the fasteners are tightened, the finished passage can miss the intended profile and pinch the seal at the same time.

Your price comparison needs to include the joint, not just the hours on the mill. A split might reduce the blank and tool reach but add setups, joint finishing, cleaning, assembly and a check in the closed condition. If a blind region is measurable only while open, the inspection plan must put the profile and cleanliness checks ahead of assembly. For a cast alternative, your review shifts to where the core ends up, local wall thickness and whether the sealing and mounting faces have enough stock to clean up. Price each route to the same finished interfaces.

## Which alloy and finish should go on the drawing?

If the design calls for 6061-T6, put that grade and temper on the drawing along with the stock form and what documentation you need. We show 6061-T6 among the grades in our [overview of aluminum material and CNC finish options](https://www.lzz-cnc.com/capabilities/aluminum-cnc-parts/). Suitability depends on load, temperature and fluid exposure. The joining and finishing routes must leave the part in the condition the design requires. If a process changes the temper, the designer needs to qualify the properties after processing before you authorize a substitute.

For billet intake manifold anodizing, an exterior color callout is not a finish specification for a seal or a locating pilot. A fitted pilot or seal bore may need to stay bare, or it may need the coating included in its final size. Our [guide to protecting precision features during anodizing](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/) explains how to show the end of the mask at a chamfer, shoulder or seal track instead of marking the whole area with a color alone. If anodizing extends into a close fit, the finisher needs to work with growth into the opening and process variation, not just the nominal coating thickness.

Your treatment map should distinguish visible faces, rack contact areas, internal passages and all the surfaces with a final fit. For air and specified fluid paths, the designer should review both the finished surface and how it is cleaned in the intended service. If a shop proposes sizing a bore after anodizing, the newly exposed material needs the right protection. A part that fits after rework but no longer has the specified surface is not ready to assemble.

An attractive finish can hide an undersize pilot or a raised mask line on a gasket land. Measure final fits after treatment. Tie any approved exception to the drawing and material lot. A pre-coating measurement helps the machinist plan the cut, but it cannot establish the finished fit.

## What needs inspection before and after the joint closes?

For intake manifold sealing surfaces, the section through a seal should show the part it contacts, the contact area, allowed texture and flatness, and the actual edge or groove. A groove needs its section relative to the locators and the hardware that clamps the joint. The loose halves might pass their individual checks and still shift when seated and tightened. If the installed gasket wanders onto the port or the register does not fully seat, the inspector needs to see that before the functional test. For threaded auxiliary ports, identify the [sealing interface](https://www.lzz-cnc.com/resources/technical-guides/choosing-thread-and-seal-requirements-for-machined-fittings/#sealing-interface) separately.

| Build stage | What you check there |
| --- | --- |
| Machined, still open | Runner profiles, hidden intersections, local texture and cleanliness before the lid or other half blocks access |
| Final finish on the loose pieces | Seal lands, locating pilots, size and position of holes and treatment boundaries from the drawing datums |
| Assembled on the specified hardware | Joint seating, shift or step at the passage, fastener engagement and where the gasket sits against the port |
| Specified functional test | Part IDs, actual hardware, fixture, medium, procedure, conditions and pass limit |
| After test and before packing | Cleanliness after the approved cleaning method, protection of faces and identification of matched parts |

For a vacuum leak test on an intake manifold, specify the joints, test medium, pressure differential, plugged and open ports, installed seals, settling time, method and allowable leakage with units. Record temporary hardware. The air test covers neither the fuel rail nor its seals. A passing leak test cannot verify a runner profile that went unmeasured before assembly. Keep open-part readings in the intake manifold joint inspection record even if another facility tests the assembly. Manifold flow testing and pressure testing each need an agreed procedure, pass criteria and a responsible party. Dimensional results alone cannot predict a power gain.

An assembly check has to reproduce the condition that controls the fit. If a joint was checked finger-tight and the drawing needs the position at final tightening, the result is incomplete. A repaired seal face or a fresh finish also triggers a review of the dimensions and tests the repair affects. Put any permitted deviation next to the part ID and drawing revision so the next lot is built to the right requirement, not to a one-off concession.

## Are you ordering a plenum or a complete manifold?

If you order billet intake plenum machining only, the job might stop at the shell and lid. A machined component set might add runners, flange and adapters but leave the seals, rail, injectors, throttle and joining to you. For an assembly, list each component, who supplies it and which fit trials or functional tests the price includes. Our [machined intake-system components](https://www.lzz-cnc.com/machined-parts/gallery/custom-billet-intake-manifold-manufacturer-and-automotive-performance-prototype-supplier/) page uses the installed model to identify each machined or bought-in part and prices functional testing separately from fitment.

Open the exported STEP or IGES file and cut a section through a runner. If only the exterior survived the export, the shop cannot quote the internal machining or inspection. Match the manifold and chamber revisions.

A 105 mm throttle opening tells you little about what arrives in the box. The [Holley Hi-Ram 300-117](https://www.holley.com/products/ls_power/ls_intakes/hi_ram/parts/300-117) for GM LS3/L92 includes fuel rails. The throttle body, injectors and intake port gaskets are separate. On [LZZ’s custom manifold with injector ports](https://www.lzz-cnc.com/machined-parts/gallery/custom-billet-aluminum-intake-manifold-manufacturer-and-automotive-prototype-supplier/), the assembly model locates the injector seats and rail mounts. The price for machining the mounts may exclude the rail itself. Compare the hardware line by line. [Holley’s installation guidance](https://www.holley.com/support/intake_manifold/) applies to its own parts and cannot establish fit on a custom design.

In a billet vs cast intake manifold comparison, billet makes sense for a short run when cutting and inspection can reach the necessary geometry and you do not need cast parts to validate the design. Casting is worth a separate comparison if the passage shape or quantity changes the economics. A machined prototype may prove that the flanges align while saying nothing about core position, local wall thickness or the as-cast internal surface on the production route. Carry the fit result forward only where the interfaces and conditions still match. Recheck the parts of the design affected by the new route.

We need a drawing revision for each made-to-print piece and a part number for each mating item you supply. If two halves have been fitted and inspected together, identify the pair through finishing and pack them as a pair. When your receiving team is doing the assembly, you should also specify protection for exposed seal faces and cleaned passages. Otherwise, a set that met its drawing is back in inspection before it can be bolted together.

Send the full model, head and throttle interfaces, quantity and parts list. We can flag checks that must precede closure and quote the requested delivery condition. Name who will assemble the parts, resolve open design questions and sign off each test. Keep the drawings, approved mating parts or controlled equivalents, dimensional reports, exceptions and outstanding tests in the [sample approval record](https://www.lzz-cnc.com/resources/ordering/machined-prototype-approval-checklist/). A different throttle, seal or runner calls for a fresh review of the affected checks.

## Frequently Asked Questions

### How do I specify the plenum volume for a billet intake?

Specify the net air volume between named planes in the installed configuration. If your design uses the throttle face and runner entries, subtract the baffle and any sensor or fitting that projects between them. Give the units and model revision, and state whether the value is nominal in CAD or has to be verified on a finished part. Flow distribution still needs its own comparison.

### Is the mounting pattern enough to align the intake ports?

No. The pattern tells you where the fasteners go, but clearance around bolts does not establish the installed port position. Tie the port shapes to the head face and the actual dowels or other locators. Include the gasket opening and allowable shift at assembly, and check the actual head revision rather than inferring fit from bolt spacing.

### When should a billet manifold be split into separate pieces?

Split it when the one-piece route leaves a required surface out of reach of the cutter, holder or inspection probe, and the new joint can be located and sealed. Compare both routes on a section through the obstruction. The split needs its own limits on passage mismatch, room for fasteners and a check before closing up any surface you cannot reach afterward.

### Which intake manifold surfaces may need protection during anodizing?

Close-fitting pilots, seal seats and electrical contacts are the first features to review. The drawing should give the final size and surface for each one and place the mask edge clear of the area that makes contact. A dimension taken before anodizing is not a final fit reading. If later sizing exposes metal, the designer needs to approve its service protection.

### How can I compare a billet plenum and a complete manifold quote?

Match the delivered parts first. A plenum price might cover the shell and lid alone, while a manifold assembly price might also include runners, seals, adapters, hardware and joining. Both bids need the same revision, material and finished state for any items you compare. Put fit trials and functional tests on separate lines and identify which parts have to ship together.

## Sources

- [LZZ CNC: Custom billet aluminum intake plenum manufacturer and high performance tuning parts supplier](https://www.lzz-cnc.com/machined-parts/gallery/custom-billet-aluminum-intake-plenum-manufacturer-and-high-performance-tuning-parts-supplier/)
- [LZZ CNC: Critical features CNC drawing](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
- [LZZ CNC: Aluminum CNC parts](https://www.lzz-cnc.com/capabilities/aluminum-cnc-parts/)
- [LZZ CNC: Which aluminum features need masking before anodizing](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/)
- [LZZ CNC: Custom billet intake manifold manufacturer and automotive performance prototype supplier](https://www.lzz-cnc.com/machined-parts/gallery/custom-billet-intake-manifold-manufacturer-and-automotive-performance-prototype-supplier/)
