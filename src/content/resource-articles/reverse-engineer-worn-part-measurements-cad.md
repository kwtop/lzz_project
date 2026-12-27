---
sourceId: "G07-A2"
category: "technical-guides"
slug: "reverse-engineer-worn-part-measurements-cad"
title: "Reconstruct a CNC drawing from a worn sample"
seoTitle: "CMM and 3D Scanning for Reverse Engineering CNC Parts"
description: "Choose measurements for accessible and hidden features, confirm material and wear, and define CAD files, datums and approvals for a machined replacement."
published: "2026-12-02"
image: {"id": "g07-a2-cover", "src": "/media/evidence/cmm-detail-1200.webp", "width": 1200, "height": 1600, "alt": "A coordinate measuring machine with its probe over a workholding fixture", "caption": "Coordinate measuring machine in the LZZ inspection area.", "origin": "original-photo", "srcset": "/media/evidence/cmm-detail-480.webp 480w, /media/evidence/cmm-detail-800.webp 800w, /media/evidence/cmm-detail-1200.webp 1200w"}
sources: ["https://ims.evidentscientific.com/en/insights/considerations-using-xrf-pmi", "https://www.nist.gov/publications/evaluating-ct-metrology-influence-material-thickness-measurements", "https://www.nist.gov/publications/inspection-embedded-internal-features-additively-manufactured-metal-parts-using", "https://www.nist.gov/publications/sources-errors-structured-light-3d-scanners", "https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer"]
---

## Quick Answer

Use a probe on the mating features, scan the overall shape and keep the measured dimensions separate from those approved for the replacement. A CMM measures reachable fitted features from an agreed alignment; an optical scan captures the outside form where surfaces are visible and suit the instrument. For reverse engineering a worn part, use CMM probing and 3D scanning where their measurements answer different questions. Agree on a separate method for a hidden bore or passage, or use reliable records to verify its geometry. A mesh records the surface as it is today. The released drawing sets the approved nominal sizes and tolerances after wear, material and the mating assembly are reviewed. If you want editable CAD, agree the native format and revision before ordering.

## When a probe is better than a scan

If you are weighing CMM vs 3D scanning for reverse engineering, use the probe for anything that fits and the scan for anything that only has to look and clear right. When you are reverse engineering worn parts, you face two questions about each one: what shape is it now, and what shape should the new one be? Measurements around the contact, compared with the known mate and then approved as an intended size, answer the second. Skip that step and the replacement rebuilds the wear in new metal.

An optical scan collects many points on a visible curved surface and is good at relating the general shape of a casting or cover. For a bearing seat, a coaxial step or a hole position, a CMM or a dedicated gauge is the better tool, provided the setup can reach the feature and its uncertainty suits the tolerance. Part size, material, surface condition and how you support the part affect both methods, and with them the reverse engineering measurement accuracy you can expect.

Probing gives clean results for a plane, a cylinder or a diameter. Your report should say which points were taken and where along the working length they sit. On a deep bore the probe may reach only the end. If the middle of the bore does the locating, an easy reading at the mouth gives the wrong basis for the drawing. An internal gauge covers the section the CMM cannot reach in that setup.

Optical point clouds have their own blind spots. Shiny, dark or steep surfaces return data differently from matte ones in the same scan, and edges, cavities and shadowed faces come back with missing points. Mesh software fills some gaps by interpolation, which is fine for a shape study. If your drawing needs a measured dimension there, keep any interpolated area flagged. NIST's [study of structured light scanner errors](https://www.nist.gov/publications/sources-errors-structured-light-3d-scanners) explains how the geometry and conditions of an optical measurement change its results.

The usual way to combine CMM and 3D scanning for reverse engineering is to scan the outer form and probe the fitted seat, thread or mounting pattern in one agreed alignment. The report then records the references used to register both data sets and any surface left unmeasured. Our 1,500 m² Hangzhou plant has a CMM, height gauges and optical measurement equipment, as our [factory and quality service](https://www.lzz-cnc.com/factory/) page shows, and we agree the methods and report scope for each order. Check that the methods you are counting on are named on your quote.

| Feature in your sample | Method to start with | What still needs a check |
| --- | --- | --- |
| Open contoured housing | Optical scanning plus reference features | Missing areas, alignment and interpretation of damage |
| Bearing seat or locating face | Contact measurement or calibrated gauge | Working length, support and feature uncertainty |
| Blind passage or deep internal groove | Accessible internal tool, records or specialist review | Real reach, location and confidence in the inferred geometry |
| Coated or visibly worn zone | Separate data from mate, unworn area or approved test | Difference between current measurement and intended design |

## How to handle bores and passages you cannot see

You need a separate measurement plan for reverse engineering hidden features. On a stepped bore you can see the end, but the shoulder, groove and cross-hole intersection often sit beyond an outside probe. A section view on an older drawing, the matching seal or a dimension from the mating component guides the reconstruction. The engineer marks which parts of the model are known and which are still proposals.

For reverse engineering inaccessible bores, an internal gauge or probe measures the diameters and depths it can reach. A groove is harder: the tool has to get in, then reach the side walls or the root. A scan from the opening usually leaves those walls and the end in shadow. Your measurement plan should say in advance what happens if the tool stops short, so no unknown picks up a firm size on the new drawing by default.

For some parts a specialist provider can use X-ray computed tomography to see inside. In a [NIST study of embedded features](https://www.nist.gov/publications/inspection-embedded-internal-features-additively-manufactured-metal-parts-using), X-ray CT was used to inspect internal features of additively manufactured metal parts. That is not a general measuring capability for a used sample. NIST's [work on material thickness in CT measurement](https://www.nist.gov/publications/evaluating-ct-metrology-influence-material-thickness-measurements) shows how the object's material and wall thickness affect CT results, so agree up front what the provider can resolve on your part and how the result will be checked.

If you take the part apart or section it, you expose the passage, but you also change or destroy the original. As the equipment owner, you approve which sample is cut and how far. A second failed piece or a spare is a better candidate than the only working reference. Record how the cut relates to the original alignment and keep the pieces you need to read the shape. If the part must come back intact, say so in the inquiry.

When a critical hidden feature stays unknown, mark it on the drawing package and hold approval. A passage size taken from a catalog or a related part stays a proposed value until you approve it, and the affected drawing stays on hold while fit and duty are open. The new drawing shows that designed value apart from any observed measurement. We settle those open items before machining from an [existing physical sample](https://www.lzz-cnc.com/capabilities/starting-with-a-sample/).

## What you can learn from an unknown material

Paperwork comes first in reverse engineering material identification. If you have an original drawing, a mill certificate, a spare part number or a known original mate, it will often narrow the grade and condition faster than any test. An old coating or color identifies nothing. If the metallurgy of the stock affects how the part works, bring in an independent materials specialist and agree which surfaces must stay intact.

Handheld X-ray fluorescence identifies the main alloying elements within its range. The instrument maker [Evident describes limits of handheld XRF for carbon](https://ims.evidentscientific.com/en/insights/considerations-using-xrf-pmi) and other light elements. A reading that shows you the major elements will not separate grades that differ mainly in carbon or another element the gun does not see. Those grades need a laboratory method, on a surface prepared and sampled the way that method requires.

Chemistry and supply condition are two different findings. A matching composition says nothing certain about heat treatment, hardness, grain structure or a hardened surface. A materials engineer can tell you which extra measurements count for the duty and where on the part they may be taken. If your part is safety-related or expensive to replace, the data has to be strong enough for whoever signs the engineering decision. Until it is, the requirement stays open on the drawing.

Decide where readings will be taken before you call a test nondestructive. Paint, plating or contamination on a finished surface gets read along with the base metal. The specialist will usually prefer a prepared area or an unused reference sample to characterize the stock underneath. If your only original has a working coating or must go back into service, write down which areas may be prepared. The test report should say where the sample was measured and what that reading shows about the part.

If you need a replacement part material substitution, the proposal names the new grade and condition and compares it with the original on the properties the duty needs: load, temperature, contact wear, corrosion, and how the part is machined and finished. The mating part and any lubricant enter that comparison too. The same geometry in a new alloy is a design change whenever the material is part of how the component works.

We quote against an agreed stock definition. Our [material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) links the grade and condition to the working faces and to the material records we keep from manufacture. If the original grade cannot be verified, you approve a new grade together with a check plan as design owner, and that decision stays with the reconstructed drawing.

## Which surfaces still show the original geometry?

You start reverse engineering wear compensation by finding the surfaces that the wear never reached. A bushing often has a polished band where the shaft ran and a less affected section near a shoulder. A damaged bracket may have one bent corner while its broad seating face is still true. Measuring both ends, symmetric regions and any other example of the part shows whether an apparent taper is original shape or damage.

Name the reference in the state you mean. An old shaft can show a worn central band, while a new bearing size describes the installed fit. When both shaft and mate are worn, the measured running clearance describes the current pair and nothing more. Your reverse engineering mating dimensions should come from a known mating item or a service specification instead; the engineer sets the tolerance range from that source and shows which area of the sample supports it.

**Example:** At three positions an old shaft measures 19.98, 19.82 and 19.97 mm. The middle reading sits 0.16 mm below one end and 0.15 mm below the other, which points to local wear. It does not prove the original nominal was 20 mm. A preserved seat, the specified mating bearing or the original drawing gives firmer ground. The replacement target goes on the drawing once the engineering owner has weighed size, form and installed fit together.

A warped part has a condition to record as well. How it is supported or clamped changes what the probe or the scanner sees. If your original housing only worked bolted into an assembled support, define which measurements stand for that installed setup. A free-state mesh of a flexible panel documents the damage well; the mounted geometry still needs its own definition.

Keep two models: the measured model of the worn item and an approved model of the replacement, each with its own identifier. Any drawing feature that differs from the scan carries a reason and an accepted requirement, such as restoring an unworn symmetry or fitting a newly chosen mate. Years later, the next engineer sees why the difference is there instead of "correcting" it back to the scan.

## Which CAD and drawing files should you receive?

Each file does a different job. A scan file holds points or surface shapes. A native CAD model holds editable features and design history, but only if it was built and delivered that way. A STEP file carries the geometry and, depending on the data, some manufacturing information. The approved drawing or model-based definition gives the governing tolerances, material, finish and acceptance. Your quote should list which of these reverse engineering CAD deliverables you receive and who may modify them.

An editable model pays off when you expect later revisions. Name the native format, the release version and whether fit changes must keep a parametric history. A STEP file is worth having as well: going from sample to STEP model gives you geometry that any other CAD system can import. NIST's [STEP file analyzer documentation](https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer) explains the kinds of information a STEP file can hold; check which of them yours will contain.

The drawing package marks which dimensions came from measurement and which are engineering requirements derived from it. A coordinate table or report for the observed part can travel with the manufacturing data. A bore or spline inferred from another item carries its source and its approval. Without those notes, a reviewer looking at a clean rendered solid assumes every feature was measured.

File control gets serious once two or three versions are circulating. The model and the drawing carry the same governing part number and approved revision. Write down which file wins in a conflict, and mark any extra drawing or report as reference only. The [LZZ RFQ checklist](https://www.lzz-cnc.com/resources/ordering/rfq-checklist/) shows how to tie the files to the revision, units and required inspection. Agree the stage at which the files are handed over.

When [ordering a replacement from a worn sample](/resources/ordering/reproduce-obsolete-machined-parts-from-sample/), mark reconstructed dimensions separately from direct measurements. The buyer can then approve the intended fit before a blank is cut.

## Who owns the reconstructed requirements?

You do, or whoever is authorized to approve design on your equipment. That person decides the working datums, the reverse engineered drawing tolerances and the permitted changes. We advise which surfaces can be held and checked and supply measured results. The toleranced drawing turns that discussion into a release instruction, and it shows who can approve a departure, which revision it affects and where the accepted test report is kept.

In reverse engineering datum reconstruction, your datums follow how the new part works in the real assembly, not how the worn sample happens to sit. Pick a seat, bore or face that both the machinist and the inspector can use. A scratched exterior may be the easiest datum in a mesh, while the installed part locates on a pair of preserved features. Our [drawing and datum guide](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/) explains which controls follow the assembly and which define a single feature or surface.

Every limit on the drawing should have a reason. If your clearance must be held along a slide, state the length, the mating range and the support condition. A dimension copied from the sample's most worn region builds the wrong clearance into every new part. If the new design also changes material or surface condition, the package names the trial or functional check needed before production release.

Before you approve the drawing package, we will review it against the measured part, the mate and the unresolved features. Use our [drawing inquiry](https://www.lzz-cnc.com/quote/) to tell us what must be reproducible, which files you need and who signs off the reconstruction. The released documents and the sample's identity then stay attached to the machining order.

## Frequently Asked Questions

### Should a worn sample be scanned or measured on a CMM?

Both, in most cases. A CMM measures reachable fitted features and datums; an optical scan captures visible free-form surfaces and the outside contour. Close fits and controlled datums go to the probe or a suitable gauge. Before the work starts, find out what each setup can reach and whether its uncertainty suits the tolerance on that feature. The report should name every area left unresolved.

### How can I confirm a bore nobody can reach from the opening?

Not by measuring the sample from outside. A hidden bore needs a suitable internal measurement, a released drawing or an approved intact reference. A measuring specialist can judge whether an internal tool or a CT method will resolve it. Destructive checks need the owner's permission and often a second sample. Until a design or measurement decision is accepted, keep the critical feature marked as unresolved.

### Can handheld XRF tell me the exact material of an old part?

No, not on its own. Handheld XRF identifies many alloying elements within the instrument's limits, but grades that differ mainly in carbon need a laboratory method, because handheld XRF does not measure carbon directly. Heat treatment and surface hardening need other tests again. If a low-carbon grade or a hardened surface affects the duty, agree further identification with a qualified provider before you specify the replacement.

### Can I base a replacement tolerance on the old measurements alone?

No. Base it on function and an approved nominal geometry, and keep the old dimensions as data from the sample. A worn surface may measure outside the intended fit. The mate, service data, unworn features or an engineering calculation give a better target. Your report should show how the approved limit was chosen and which trial or inspection will prove it works.

### Will an editable CAD file be included with a new part?

Only if the quote names it. Editable CAD is included when the quote states the native format, revision and any required parametric history. Some jobs deliver a neutral model or a drawing plus separate reports; others deliver native files with editable features. Set the format, revision, rights and approval point for each file. Then confirm which document governs production and keep it linked to the measurements behind the reconstruction.

## Sources

- [NIST: Sources of errors in structured light 3D scanners](https://www.nist.gov/publications/sources-errors-structured-light-3d-scanners)
- [LZZ Precision: Factory and quality](https://www.lzz-cnc.com/factory/)
- [NIST: Inspection of embedded internal features in additively manufactured metal parts](https://www.nist.gov/publications/inspection-embedded-internal-features-additively-manufactured-metal-parts-using)
- [NIST: Evaluating CT metrology and the influence of material thickness on measurements](https://www.nist.gov/publications/evaluating-ct-metrology-influence-material-thickness-measurements)
- [LZZ Precision: Starting with a sample](https://www.lzz-cnc.com/capabilities/starting-with-a-sample/)
- [Evident: Considerations when using XRF for PMI](https://ims.evidentscientific.com/en/insights/considerations-using-xrf-pmi)
- [LZZ Precision: Material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [NIST: STEP File Analyzer and Viewer](https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer)
- [LZZ Precision: CNC machining RFQ checklist](https://www.lzz-cnc.com/resources/ordering/rfq-checklist/)
- [LZZ Precision: Critical features on a CNC drawing](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
- [LZZ Precision: Request a quote](https://www.lzz-cnc.com/quote/)
