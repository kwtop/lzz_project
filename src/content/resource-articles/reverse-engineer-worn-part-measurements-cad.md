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

An old shaft may still fit its mating part even after one side of a journal has worn down. Measure the surviving fits and mounting references first. A coordinate measuring machine (CMM) suits accessible precision features, and a 3D scan can capture the outside profile. Give the design owner a separate list of measured, inferred and approved dimensions before releasing the replacement drawing.

## When a probe is better than a scan

CMM probing and 3D scanning answer different questions about a worn part. The working features decide which method comes first. You need to see the measurements around the contact, compare them with the known mate and get the intended size approved. That approval keeps the replacement from rebuilding the wear into a new part.

Use the measuring method that fits each feature. An optical scan can capture many points on a visible curved surface and help relate the general shape of a casting or cover. A CMM or a dedicated gauge may be a better choice for a bearing seat, coaxial step or hole location if the setup can reach it and the uncertainty suits the requirement. The part's size, material, surface condition and support matter to both methods.

Probing accessible points can give clear results for a plane, cylinder or diameter. The report should identify which points and where along the working length they come from. A probe may only reach the end of a deep bore. If the middle does the locating, measuring an easy end may give a wrong basis for reconstruction. An appropriate internal gauge or other approved method can address an accessible section the CMM cannot reach in that setup.

An optical point cloud has its own limits. Shiny, dark or steep surfaces can return data differently from matte surfaces in the same scan. Edges, cavities and surfaces in shadow may have missing points. A mesh can visually fill some gaps by interpolation, which may be acceptable for a shape study. An interpolated area should stay identified when the drawing requires a measured dimension. NIST's [study of structured light scanner errors](https://www.nist.gov/publications/sources-errors-structured-light-3d-scanners) describes why the geometry and conditions of an optical measurement affect its results.

A shop can combine methods. A scan can capture an outer form, while a CMM or another gauge measures the fitted seat, thread or mounting pattern in an agreed alignment. The report should record the references used to register those results and any surfaces left unmeasured. We can review the proposed measurements through our [factory and quality service](https://www.lzz-cnc.com/factory/). You need to know which methods are included on your actual order.

| Feature in the sample | Useful starting method | What still needs a check |
| --- | --- | --- |
| Open contoured housing | Optical scanning plus reference features | Missing areas, alignment and interpretation of damage |
| Bearing seat or locating face | Contact measurement or calibrated gauge | Working length, support and feature uncertainty |
| Blind passage or deep internal groove | Accessible internal tool, records or specialist review | Actual reach, location and confidence in the inferred geometry |
| Coated or visibly worn zone | Separate evidence from mate, unworn area or approved test | Difference between current measurement and intended design |

## How to handle bores and passages you cannot see

A hidden feature needs a separate measurement strategy. On a stepped bore, the end is visible but the shoulder, groove and intersection may sit beyond the reach of an outside probe. A section in an older drawing, the associated seal or a dimension from a mating component can guide the reconstruction. The engineer should say which parts of the model are known and where a proposed feature still needs confirmation.

A suitable internal gauge or probe can measure accessible diameters and depth positions. For a groove, the actual tool has to enter and then reach the sides or root. An optical scan from the opening may leave walls or the end hidden. The measurement plan can specify what to do if the tool stops short. Each unknown should be handled explicitly before a new drawing gives it a definitive size.

For some components, a qualified provider can review X-ray computed tomography for internal geometry. In a [NIST study of embedded features](https://www.nist.gov/publications/inspection-embedded-internal-features-additively-manufactured-metal-parts-using), X-ray CT was used to inspect internal features of additively manufactured metal parts. That study does not give a universal measuring capability for a used sample. NIST's [work on material thickness in CT measurement](https://www.nist.gov/publications/evaluating-ct-metrology-influence-material-thickness-measurements) addresses the effect of the object's material and geometry on the method. Agree what the provider can resolve and how the result will be checked.

Disassembly or sectioning can sometimes expose a passage. It affects the original, and the equipment owner should approve the exact sample and scope. A second failed or spare piece may be a better candidate than the only working reference. Record how the cut or disassembly relates to the original alignment, and keep any pieces needed to assess the shape. If the part must be returned intact, that decision belongs in the inquiry.

When a critical hidden feature remains unknown, identify it on the drawing package and retain an approval hold. A passage size from a catalog or related part should stay marked as a proposed value until the equipment owner approves it. The affected drawing stays on hold while the fit and duty remain open. The new drawing should distinguish that designed value from an observed measurement. We address those open decisions before machining from an [existing physical sample](https://www.lzz-cnc.com/capabilities/starting-with-a-sample/).

## What you can learn from an unknown material

Start with records that can identify the component or its material lot. An official drawing, certificate, spare part number or known original mate may narrow the grade and condition. An old coating or color alone cannot identify an alloy. If the stock metallurgy matters, discuss suitable testing with an independent materials specialist and identify which surfaces must remain intact.

Handheld X-ray fluorescence can help identify alloying elements within its measurement range. The instrument manufacturer [Evident describes limits of handheld XRF for carbon](https://ims.evidentscientific.com/en/insights/considerations-using-xrf-pmi) and other light elements. A reading that shows major elements does not establish every grade designation where carbon or another unmeasured element distinguishes them. An appropriate laboratory method can be needed to resolve chemistry for those grades. The surface must be prepared and sampled in a way suitable for the method and the part.

Chemistry and supply condition are separate questions. A matching composition does not usually establish heat treatment, hardness, grain condition or whether a surface was hardened. A buyer can ask a materials engineer which additional measurements matter to the duty and which areas can be tested. If the component is safety sensitive or expensive to replace, the evidence should be strong enough for the person taking the engineering decision. A missing requirement can remain open while another source is sought.

Plan where the material readings will come from before assuming a test is nondestructive. A finished surface can include paint, plating or contamination that the instrument reads along with the base material. The specialist can recommend an approved area or an unused reference sample to characterize the underlying stock. If the only original has a functional coating or must go back into service, record which areas may be prepared. The resulting report should say where the sample was measured and what that reading can establish about the component.

A material substitution should name the proposed grade and condition and compare the properties needed for the service. Load, temperature, contact wear, corrosion and how the part is machined and finished might all matter. The mating part and lubricant, where applicable, also help set that decision. A serviceable geometry in a new alloy is a changed design when the material is part of how the component works.

We quote against an agreed stock definition. Our [material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) connects the grade and condition to the working faces and records from manufacture. If there is no verified original grade, the design owner can approve a new grade with an appropriate verification plan and keep that decision beside the reconstructed drawing.

## Which surfaces still show the original geometry?

Look for surfaces unaffected by the wear that made replacement necessary. A bushing may have a polished band where a shaft ran, with a less affected portion near a shoulder. A damaged bracket may have one distorted corner while its broad seating face remains useful. Measurements on both ends, symmetric regions and other examples can help show whether an apparent taper belongs to the original shape or the damage.

Name the reference in the correct state. An old shaft can show a central band with visible wear while a new bearing dimension describes the installed fit. If both the shaft and its mate are worn, the measured running clearance reflects the current pair. The engineer can identify a tolerance range from a known mating item or service specification and show which area of the sample supports it.

**Example:** At three positions an old shaft measures 19.98, 19.82 and 19.97 mm. The lower middle reading suggests a local change relative to the ends. It does not establish that the original nominal was 20 mm. A preserved seat, approved mating bearing or original drawing can give more evidence. The replacement target belongs on the drawing once the engineering owner has considered size, form and installed fit together.

A warped part also has a condition that should be recorded. How it is supported or clamped can change what the probe or scan sees. If the original housing worked only in an assembled support, define which measurements represent the intended setup. A free-state mesh of a flexible panel can be useful for documenting damage and still need a separate geometry for the mounted part.

A reconstruction can keep a measured model of the worn item and a separate approved model of the replacement. Give each its own identifier. Drawing features that differ from the scan need a reason and accepted requirements, such as restoring an unworn symmetry or fitting a newly selected mate. The next engineer can then see why an intentional difference was introduced.

## Which CAD and drawing files should you receive?

A scan file records points or surface shapes. A native CAD model can contain editable features and design history if the files are built and delivered that way. A STEP exchange file can carry geometry and, depending on the data, manufacturing information. An approved drawing or model-based definition can give governing tolerances, material, finish and acceptance. A quote should state which of these files the buyer receives and who can modify them.

An editable model is useful when the buyer plans later revisions. Name the required native format, release version and whether fitting changes need to preserve a parametric history. A STEP file can also be valuable because another CAD system can import the agreed geometry. NIST's [STEP file analyzer documentation](https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer) explains the types of information STEP may carry. The buyer needs to know which of those are actually included.

The drawing package should identify which dimensions come from measurements and which are derived engineering requirements. A coordinate table or report for the observed part can accompany the manufacturing data. A bore or spline inferred from another item should have its source and approval recorded. This lets the buyer review changes without assuming that a rendered solid proved every feature.

File controls become important when several versions circulate. The model and drawing should share the governing part number and approved revision. State how a conflict is resolved and identify any extra drawing or report that is for reference only. The [LZZ RFQ checklist](https://www.lzz-cnc.com/resources/ordering/rfq-checklist/) shows how to relate the files to the revision, units and required inspection. The file handover should happen at a named stage in the agreement.

## Who owns the reconstructed requirements?

The equipment owner or authorized design approver decides the working datums, tolerances and permitted changes. The machinist can advise which surfaces can be held or checked and provide measured results. A toleranced drawing turns those discussions into a release instruction. It should show who can approve a departure, which revision it affects and where the accepted test record is kept.

Datums should reflect how the new part works in the real assembly. Choose a seat, bore, face or other working reference that is available to the machinist and inspector. A scratched exterior may be convenient in a mesh, while the installed part actually locates on a pair of preserved features. Our [drawing and datum guide](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/) explains which controls follow the assembly and which define a separate feature or surface.

A dimensional limit should carry a purpose. If clearance has to be controlled along a slide, state the length, mating range and support condition. A dimension copied from the sample's worst worn region could lead to a wrong clearance. If the new design also changes material or surface state, the package should name any trial or functional check needed before its release to production.

We can review a drawing package with the measured part, mate and unresolved features before it is approved. Through our [drawing inquiry](https://www.lzz-cnc.com/quote/), share what must be reproducible, which files you need and who can sign off the reconstruction. The released documents and sample identity can then stay with the machining order.

## Common questions

### Can handheld XRF identify the exact alloy of an old part?

Handheld XRF can identify many alloying elements within the instrument's range. Grades separated by carbon content may require a different laboratory method. Heat treatment needs its own evidence, such as records or an agreed hardness test.

### When is an editable CAD file included?

Specify the native format and revision in the quotation. If you need to revise the model later, say whether the file must retain editable features or parametric history and agree on the handover rights.
