---
sourceId: "G05-A2"
category: "ordering"
slug: "machined-prototype-approval-checklist"
title: "What a CNC prototype must prove before production"
seoTitle: "CNC Prototype Acceptance for Fit, Finish and Production"
description: "Choose a printed or machined prototype, then approve material, finished fits, separate functional tests and first-article records before production."
replacesGuide: true
image: {"src": "/media/brand-photography-20261018/guide-sample-approval-1440.webp", "srcset": "/media/brand-photography-20261018/guide-sample-approval-480.webp 480w, /media/brand-photography-20261018/guide-sample-approval-800.webp 800w, /media/brand-photography-20261018/guide-sample-approval-1120.webp 1120w, /media/brand-photography-20261018/guide-sample-approval-1440.webp 1440w", "width": 1440, "height": 960, "alt": "Machined bracket being checked against a mating component", "origin": "image-reference", "position": "50% 45%", "mobilePosition": "50% 45%", "id": "g05-a2-cover", "caption": "A trial fit checks this joint. It cannot establish whether the next batch will fit."}
sources: ["https://www.nist.gov/additive-manufacturing/research-areas/technologies", "https://www.nist.gov/publications/measurement-science-roadmap-polymer-based-additive-manufacturing", "https://www.lzz-cnc.com/capabilities/prototype-machining/", "https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/", "https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/", "https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/", "https://www.elesa-ganter.com/siteassets/PDF/EN/GN%20617.pdf", "https://www.lzz-cnc.com/about/how-we-work/", "https://www.lzz-cnc.com/resources/ordering/prototype-vs-small-batch-cnc/", "https://www.lzz-cnc.com/quote/", "https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/"]
---

## What can you approve from one sample?

A circuit board fits in an unfinished housing. Can you release the batch? You can accept the board clearance if the finish won’t affect it. The lid register and locating bore may still need measuring after anodizing. Set CNC prototype acceptance criteria for each decision. Keep the drawing, sample ID, mating parts and test method together. Repeat any hand-adjusted fit on a representative production part. For pressure, electrical or other functional tests, agree on the fixture, provider and limits first.

## Which prototypes need machining and which can be 3D printed?

If the mount lines up but a socket wrench cannot reach a screw, a tighter position tolerance won’t solve the problem. Try the wrench with the cover and adjacent parts in place. A printed model may answer that clearance question. A machined sample from the specified stock can tell you whether a bearing still fits after finishing. Record the configuration and conditions for each finding.

When weighing CNC prototyping vs. 3D printing, start with the cost of a wrong decision. If your team is checking where a connector sits, or how much room a screwdriver needs, you can often use a quick shape model. A prototype that must accept a real bearing or seal in the intended material usually needs the same machining route and stock as the proposed part.

Additive manufacturing builds a shape by depositing or fusing material in layers, and the [NIST review of additive manufacturing technologies](https://www.nist.gov/additive-manufacturing/research-areas/technologies) describes several distinct processes. Print material, build direction and post-processing all change dimensions and behavior. NIST's [polymer additive manufacturing roadmap](https://www.nist.gov/publications/measurement-science-roadmap-polymer-based-additive-manufacturing) treats measurement and process control as problems of their own, separate from geometry. If anyone will read your printed sample as more than a shape check, write down its process and material.

Machining starts from a specified piece of stock and cuts it to shape, a useful starting point when you need a metal fit or finish that matches the intended part. CNC cutters cannot reach some surfaces inside an enclosed cavity. Additive manufacturing can form some of those cavities, subject to support, cleaning and inspection requirements, and a printed internal passage often needs support removal or finishing before use. Your test engineer should decide how much the route matters before asking either supplier to quote.

| Question for the prototype | Starting route to consider | What the sample still needs to establish |
| --- | --- | --- |
| Is there space for a cable or tool? | Printed or machined geometry trial | Which actual mates, revision and limits are represented |
| Will a bearing or seal fit its working feature? | Representative machined seat or an equivalent reviewed route | Finished dimensions, contact condition and the intended mate |
| Does the part behave like the proposed production piece? | Same specified material, process and condition where the behavior depends on them | Agreed representative loading and test results |
| Can an internal shape be made and inspected? | Review access and measuring before choosing a process | Geometry, remaining supports or post-processing and the actual measurement method |

Some designs need two stages. A quick shape trial gives your team a decision while we review the first machined part. Specify which decisions each trial can settle. Our [prototype machining page](https://www.lzz-cnc.com/capabilities/prototype-machining/) lists the drawing, geometry and test conditions we ask for on such an inquiry. The same split works when you send a printed part as a visual reference and the machined sample must meet different material or tolerance requirements.

## What a cheaper prototype material can tell you

A cheaper material is fine when it reproduces the features your current test uses. A room-temperature check of an enclosure's cable clearances needs only representative geometry and enough stiffness to hold the parts in place. A loaded support, threaded attachment or dynamic seal depends on grade, condition, surface and time under load, so machine the sample from production stock or a grade that represents the properties under test.

If you're weighing a metal vs. plastic CNC prototype, moving to plastic changes stiffness, wear, temperature response and sometimes what happens when a fastener is tightened. Two plastics from the same family behave differently with a different grade, filler or moisture content. Our [plastic measurement guide](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/) explains why final dimensions depend on support, temperature and material condition. A low-cost sample may confirm a location while leaving the working fit and load capacity untested.

The reverse substitution catches people too. A metal prototype stays rigid where the intended polymer flexes during assembly, so its fit shows the outline clears and leaves insertion force and retention unanswered. Your report should name the material used and the result you want to carry forward. Mark every test that must be repeated on the production configuration before you buy the batch.

For CNC prototype material substitution, the cleanest approach is a written drawing departure for one identified piece, naming its purpose and limits. Request the production-grade price and lead time for a representative trial separately. Keep the original grade on the production order while we review availability and finishing. Our [materials and finish guide](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) covers how we compare exact grades, conditions and working surfaces.

## Which dimensions carry into the real assembly?

The dimensions that carry into production are the ones that locate, support, seal or set clearance with other parts. Identify the mating parts and the datums used to locate them. A row of mounting holes that went in easily on one fixture can still put the mounted unit out of line with a cover, so the drawing should define both the hole pattern and the reference that matters in service.

A 10.20 mm hole around a 10.00 mm pin leaves 0.20 mm of diametral clearance, or 0.10 mm per side when centered. A flange may bolt up even with a misplaced hole. Measure [hole size, pattern location and angular orientation](/resources/technical-guides/datums-and-hole-position-on-circular-machined-parts/) separately.

**Lid example.** These limits apply only to this example. A sample lid has a locating tab allowed to be 9.90 to 10.00 mm wide. Its receiving groove is allowed to be 10.05 to 10.20 mm wide at the finished contact. On size alone, clearance runs from 0.05 mm (10.05 − 10.00) to 0.30 mm (10.20 − 9.90). An easy-fit sample may sit at the 0.30 mm end. Before accepting the whole range, your team has to account for position and form, the assembled state and any thermal or finish effects. Record both widths and where the tested fit falls in the range.

A drawing also covers open space, raw edges and the outer profile. Highlight the features that locate the part while retaining every required check. In your CNC prototype tolerance specification, identify the section to measure. The diameter and form at the entrance to a bore can differ from those at the bearing seat.

A prototype also exposes interfaces the drawing is missing. When a purchased cable passes a sharp internal corner, the assembly team often finds that bend room, not the nominal opening, is the real limit. Your change should describe that new constraint and the surrounding dimensions it affects. It then gets a measurement or an objective assembly test, instead of an open request to “make it fit.”

In the [first-article inspection report](/resources/technical-guides/critical-features-cnc-drawing/), link each drawing feature number to its limit, measured value, method, inspection stage and pass or fail result. Keep the sample ID and revision on the report. A photo of the board in place can document a trial but cannot establish hole position. Supply any required FAI standard or form with the inquiry so we can agree on coverage. A missing result stays open.

## Where the prototype finish needs to match

Use the production finish whenever the trial depends on it. A seal depends on finished surface texture or edge condition. A coating changes a bore's usable diameter. An electrical contact needs bare metal in exactly the intended place, and a cosmetic review needs the real finish or an accepted representative sample. For an early envelope trial you can skip finishing, as long as those later checks stay open on the record.

An aluminum housing may have a visible face, a fitted register and a conductive contact. Review appearance separately from the register size and masking boundary that determine whether the lid seats and the contact works. Our [anodizing masking guide](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/) explains why the drawing has to mark which features are protected and which limits apply after the treatment.

A finishing supplier needs somewhere to hold or hang the part. Mark where rack marks are acceptable and which faces must remain clear. Specify how to judge burrs, edge breaks and handling marks in each zone. If the part will be sealed or painted later, say whether the fit check takes place before or after that operation.

A dimensional report taken before polishing or treatment can help diagnose stock or geometry issues. It leaves the finished fit open. Pair those early measurements with the results needed after finishing. Agree in the quotation which finish and dimensional records will accompany the sample.

## Who supplies the pressure or functional test?

The provider named in the quotation runs the test. A pressure test, a leak check and an operating trial are three different jobs. Spell out the CNC prototype pressure test requirements in the order. Identify the test, provider, sample, configuration, acceptance limits and required report. “Functional check” alone gives the provider no pass criteria.

A machined body can have a bore, a sealing face and threaded ports that all measure in tolerance, while the assembled system still depends on the real fasteners, fittings, seals and preparation. The trial needs the approved configuration and the technical requirements for its service. Where you own the specification and the lab procedure, we supply a measured component and you run the assembly test. Assign functional test responsibility in writing before the prototype is made. If the scope includes an outside qualified lab, the offer should name it and the basis of its work.

Consider a spring-loaded pin. The [Elesa+Ganter GN 617](https://www.elesa-ganter.com/siteassets/PDF/EN/GN%20617.pdf) has no rest position. If the catalog dimensions suit the bracket and the pin needn’t stay retracted, try that size first. For a [custom LZZ indexing plunger](/machined-parts/gallery/precision-stainless-steel-indexing-plunger-manufacturer-and-spring-loaded-locking-pin-supplier/), specify the tip-to-shoulder distance, travel and spring requirements. In either case, [test engagement and withdrawal](/resources/technical-guides/what-matters-when-ordering-a-custom-indexing-plunger/) in the actual bracket and record the mounting setup.

Your approval plan should also say whether the sample stays usable after the test, and which measurements come first. A trial can mark or alter a surface that later has to be compared with the drawing. Budget a second specimen, or use a separate sample for that review. A photo or gauge reading taken before the test records the earlier condition only, and should be filed that way.

Our [inspection and order process](https://www.lzz-cnc.com/about/how-we-work/) covers agreed material and dimensional records. For a functional test, include the procedure, site, required results, report and person responsible for acceptance in the inquiry. Specify when they must review the report. A component certificate alone cannot establish how the assembly performed.

## When the first article can release production

Repeat the critical fit check on a production-representative part before carrying forward an approval earned by a hand-fitted prototype. First article approval should show that the production setup reproduces the corrected fit without hand adjustment. That first article includes the dimensional checks and any assembly or special tests the configuration needs. You release production once the designated person accepts those results and every open decision is closed or recorded as an approved limit.

Keep prototype findings separate from the production route. A one-off with hand-dressed edges answers an assembly question but says nothing about how the corners come off a repeated setup. A change of stock or process makes an earlier result less representative too. Our [small-batch planning guide](https://www.lzz-cnc.com/resources/ordering/prototype-vs-small-batch-cnc/) covers the handover from an initial trial to repeatable inspection.

Your first production batch has to preserve what was proved. Name the manufacturing revision, the allowed materials and the sample used in the accepted trial. Your purchase order and inspection packet should read together, including which features are sampled and which are checked on every part. If a design change affects the relationship between two fitted pieces, both revisions get checked before the rest of the run starts.

Keep the approved sample, report and drawing together. Mark any failed feature, correction and difference between a modified sample and the production revision. A buyer reordering six months later should be able to identify the approved configuration. Include quantity, packing and schedule in the written release.

A conditional approval might read “Board clearance accepted. Finished bore and lid fit pending.” Identify which parts can be machined while the appearance sample is reviewed, where work must stop before treatment and who can release it. Label the unfinished lot and link its measurements to the final results.

Recheck doubtful readings against the datum, part condition and method. If a result is confirmed out of tolerance, identify the sample and stop affected work pending a documented decision to rework, replace or accept it as is. Close a missed test with the result or an approved change to the requirement.

Send the production revision, trial record, conditions to reproduce and decisions still open through our [prototype inquiry form](https://www.lzz-cnc.com/quote/). We can then specify which approval allows each operation to proceed.

## Frequently Asked Questions

### When should I machine a prototype instead of printing it?

Machine it when the test depends on the intended stock, fitted surfaces or a production-like finish, such as a bearing seat, a seal face or a threaded joint. A printed trial is usually enough to check shape, cable room or tool access. In either case, record the material and process used, and list the decisions that still wait for a more representative sample.

### Can I use plastic for an early version of a metal part?

Yes, for clearance and location checks that do not depend on metal stiffness, heat transfer or other material properties. A stiff or loaded metal interface behaves differently, so plastic results there carry no weight. Label the sample and record its actual material. Then decide whether the final metal part must repeat the fit, operating or finish checks before production release.

### Can I approve a prototype without its final finish?

Yes, for geometry only, where the missing finish cannot change the result. Use the production finish for tests of coated fits, wear, sealing, appearance or electrical contact, because a coating or texture changes each of those. On the report, list the geometry that was checked and the process that was skipped, so the production team can see which approvals are still outstanding.

### Will the workshop automatically pressure test a machined prototype?

No. A pressure test is part of a prototype order only when the method, fixture, qualified provider and acceptance criteria are agreed in writing. A machine shop's dimensional report answers a different question. Specify the intended test, the assembled configuration and the report you need, then decide whether we, an outside lab or your own lab runs it, and whether the sample represents production.

### What should be in a prototype release packet?

Include the accepted revision, the sample ID, the material, the finish, the measured readings and any approved functional test result. If something changed, the packet states what must be rechecked and which new revision that applies to. It also names who releases production and whether any open item holds the start of the next batch, so the shop knows exactly when it may cut.

## Sources

- [NIST: Additive manufacturing technologies](https://www.nist.gov/additive-manufacturing/research-areas/technologies)
- [NIST: Measurement science roadmap for polymer-based additive manufacturing](https://www.nist.gov/publications/measurement-science-roadmap-polymer-based-additive-manufacturing)
- [LZZ Precision: Prototype machining](https://www.lzz-cnc.com/capabilities/prototype-machining/)
- [LZZ Precision: Why machined plastic parts need defined measurement conditions](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/)
- [LZZ Precision: Material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [LZZ Precision: Critical features on a CNC drawing](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
- [LZZ Precision: Which aluminum features need masking before anodizing](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/)
- [LZZ Precision: How we work](https://www.lzz-cnc.com/about/how-we-work/)
- [LZZ Precision: Prototype vs small-batch CNC](https://www.lzz-cnc.com/resources/ordering/prototype-vs-small-batch-cnc/)
- [LZZ Precision: Request a quote](https://www.lzz-cnc.com/quote/)
- [Elesa+Ganter GN 617 indexing plungers](https://www.elesa-ganter.com/siteassets/PDF/EN/GN%20617.pdf)
- [LZZ Precision indexing plungers and locking pins](/machined-parts/gallery/precision-stainless-steel-indexing-plunger-manufacturer-and-spring-loaded-locking-pin-supplier/)
