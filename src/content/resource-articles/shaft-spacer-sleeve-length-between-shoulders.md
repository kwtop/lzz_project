---
sourceId: "WB-T381-N2"
category: "technical-guides"
slug: "shaft-spacer-sleeve-length-between-shoulders"
title: "Shaft Spacer Sleeve Length: How to Specify the Distance Between Two Shoulders"
seoTitle: "Shaft Spacer Sleeve Length Between Two Shoulders"
description: "Calculate shaft spacer sleeve length from hub widths and axial clearance. See how chamfers, seating faces and bearing preload affect the drawing."
published: "2027-01-02"
image: {"src": "/media/cnc-guide-details-20270102/shaft-spacer-sleeve-1200.webp", "width": 1200, "height": 800, "srcset": "/media/cnc-guide-details-20270102/shaft-spacer-sleeve-480.webp 480w, /media/cnc-guide-details-20270102/shaft-spacer-sleeve-840.webp 840w, /media/cnc-guide-details-20270102/shaft-spacer-sleeve-1200.webp 1200w", "alt": "Two turned steel spacer sleeves with flat annular faces and bore chamfers beside a stepped shaft", "caption": "This spacer design uses the flat annular faces around the bores as seats. The chamfers leave room for the radius at the shaft shoulder.", "origin": "image-reference", "id": "a2r6s6w-cover"}
sources: ["https://www.ntnglobal.com/en/products/catalog/pdf/9012E.pdf#page=69", "https://www.nsk.com/tools-resources/abc-bearings/preload/", "https://www.lzz-cnc.com/capabilities/cnc-turning-service/"]
---

Measure a shaft spacer sleeve parallel to the shaft axis, from the flat face that seats against one component to the flat face that seats against the other. If both ends contact the shaft shoulders directly, the shoulder-to-shoulder distance gives you the installed length. If a hub, bearing ring, washer or other part occupies some of that distance, subtract its installed width and account for any required axial clearance.

**Does the spacer set bearing preload?** If so, follow the approved adjustment procedure for that bearing arrangement before choosing a length. Simply filling the space between the rings could change the load on the bearings.

For a fixed gap, work from a section through the assembled shaft. Mark where each end of the spacer seats and add the dimensional limits of the adjacent parts. You can then calculate both the length to put on the drawing and the variation the assembly can tolerate.

## Which two faces determine the spacer length?

Start with a section through the shaft centerline. Follow the parts along the axis from one shoulder to the other. Mark the two surfaces that physically stop the spacer when the assembly is in its specified position.

Call the left contact face A and the right contact face B. The axial distance between A and B is the effective spacer length.

Consider three common arrangements.

| Assembly arrangement | Face A | Face B | Length to specify |
|---|---|---|---|
| Plain sleeve seated directly between two shoulders | Left shoulder face | Right shoulder face | Distance between the two seating planes |
| Sleeve between two hubs | Inward-facing end of the left hub | Inward-facing end of the right hub | Distance remaining after accounting for both installed hub widths and any specified clearance |
| Sleeve with a projecting pilot that enters a mating recess | Flat seating face at one end | Annular seating face behind the pilot | Distance between the seating faces, with pilot projection dimensioned separately |

A caliper can give a misleading reading on a loose sleeve with a pilot. Its jaws can span the tip of the pilot and the opposite end even when the pilot never touches the bottom of the recess.

If the assembly drawing shows that the pilot bottoms out instead, the contact face changes. Confirm which surface is intended to stop the part before releasing either dimension.

### Read the contact marks on both ends

When an existing spacer is available, photograph both ends before cleaning away evidence of contact. Keep the photographs oriented to the assembly so the left and right ends remain identifiable.

Look for a circular band where each end has been in contact with its mating part. Compare the inner and outer edges of that band with the corresponding flat surface on the hub, shoulder or bearing ring.

The position of each mark tells you where to look next.

- A continuous contact band on the intended flat surface supports the seating arrangement shown in the section view.
- A narrow mark along the inside edge calls for a closer look at the shaft corner radius and the sleeve’s bore chamfer.
- Contact concentrated on one side calls for a check of face alignment, burrs and the condition of the mating surface.
- A mark on the end of a projecting pilot warrants a check of recess depth and bottom clearance.

Contact marks are clues. They cannot establish the original design tolerance or confirm that the previous assembly was correct. If the marks disagree with the drawing, resolve that discrepancy before copying the old length.

## How overall length, seating distance and chamfer clearance differ

On a plain cylindrical spacer with two flat ends, overall length and effective seating distance normally coincide. An edge chamfer removes material from the corner while leaving the seating plane in its original position.

For example, if a plain sleeve measures 1.243 in. between its flat ends, adding a chamfer at each bore entrance does not automatically reduce its effective length. The remaining flat surfaces can still be 1.243 in. apart.

Will both flat ends actually reach their mating faces?

A shaft shoulder often has a radius where the smaller shaft diameter meets the larger diameter. If the inside corner of the spacer contacts that radius first, the spacer can stop short of the shoulder. Its measured length may meet the drawing while its installed position falls outside the assembly limits.

[NTN’s Rolling Bearings Handbook, Section 15.2](https://www.ntnglobal.com/en/products/catalog/pdf/9012E.pdf#page=69), illustrates the relationship between a shaft fillet, the available flat seating surface and a spacer used to accommodate a larger fillet.

For a custom spacer, check the corner in an enlarged section view using the largest permitted mating radius and the smallest permitted relief. Then check how much flat contact surface remains with the largest permitted chamfer.

Too little relief can hold the spacer off the shoulder. Too much can leave too little flat area to support the adjacent component.

If the two ends require different reliefs, identify them separately on the drawing and show the installation direction.

## Calculate spacer length from the assembly dimensions

The following **hypothetical example** shows how to specify a sleeve between two hubs on a shaft. All dimensions are in inches. The values illustrate the calculation and are not recommended tolerances for a particular machine.

Two shoulder planes fix the available axial distance once assembled. Assume one stop is removable for installation. The left hub seats against the left shoulder. The spacer separates the hubs, leaving a small specified gap between the right hub and the right shoulder.

The spacer does not set bearing preload. Assume rigid components, fully seated interfaces and measurements taken under the same reference conditions.

### Mark the dimensions on the shaft section

This schematic section shows the shaft running horizontally, the two seating faces and the required gap. The gap is enlarged for clarity. The detail of how the removable right stop attaches to the shaft is omitted.

<figure style="margin:24px 0"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Shaft shoulders, hubs, spacer and axial gap" viewBox="0 0 420 254" style="display:block;width:100%;max-width:620px;height:auto;margin:auto;background:#fcfbf8;border-radius:10px;font-family:Arial,sans-serif"><path d="M12 64H48V111H370V64H407V183H370V137H48V183H12Z" stroke="#344542" fill="#e2e5e2" stroke-width="1.35" stroke-linejoin="round"/><path d="M370 111H407M370 137H407" stroke="#344542" fill="none" stroke-width="1.35" stroke-linejoin="round"/><path d="M48 73H128V111H48Z" stroke="#344542" fill="#bdcfce" stroke-width="1.35" stroke-linejoin="round"/><path d="M48 137H128V175H48Z" stroke="#344542" fill="#bdcfce" stroke-width="1.35" stroke-linejoin="round"/><path d="M128 73H241V111H128Z" stroke="#344542" fill="#f6d5bc" stroke-width="1.35" stroke-linejoin="round"/><path d="M128 137H241V175H128Z" stroke="#344542" fill="#f6d5bc" stroke-width="1.35" stroke-linejoin="round"/><path d="M241 73H329V111H241Z" stroke="#344542" fill="#bdcfce" stroke-width="1.35" stroke-linejoin="round"/><path d="M241 137H329V175H241Z" stroke="#344542" fill="#bdcfce" stroke-width="1.35" stroke-linejoin="round"/><path d="M48 58V30H370V58M48 30l7 -4v8Z M370 30l-7 -4v8Z" stroke="#344542" fill="none" stroke-width="1.35" stroke-linejoin="round"/><text x="209" y="23" text-anchor="middle" fill="#26312f" font-size="15" font-weight="600">D</text><text x="88" y="98" text-anchor="middle" fill="#26312f" font-size="15" font-weight="600">Left hub</text><text x="184" y="98" text-anchor="middle" fill="#26312f" font-size="15" font-weight="600">Spacer</text><text x="285" y="98" text-anchor="middle" fill="#26312f" font-size="15" font-weight="600">Right hub</text><path d="M128 73V56M241 73V56M329 73V59H370" stroke="#994423" fill="none" stroke-width="1.35" stroke-linejoin="round"/><text x="128" y="51" text-anchor="middle" fill="#994423" font-size="15" font-weight="600">A</text><text x="241" y="51" text-anchor="middle" fill="#994423" font-size="15" font-weight="600">B</text><text x="349" y="51" text-anchor="middle" fill="#994423" font-size="15" font-weight="600">Gap</text><path d="M48 185V212" stroke="#344542" fill="none" stroke-width="1.35" stroke-linejoin="round"/><path d="M128 185V212" stroke="#344542" fill="none" stroke-width="1.35" stroke-linejoin="round"/><path d="M241 185V212" stroke="#344542" fill="none" stroke-width="1.35" stroke-linejoin="round"/><path d="M329 185V212" stroke="#344542" fill="none" stroke-width="1.35" stroke-linejoin="round"/><path d="M370 185V212" stroke="#344542" fill="none" stroke-width="1.35" stroke-linejoin="round"/><path d="M48 205H128M48 205l6 -3v6Z M128 205l-6 -3v6Z" stroke="#344542" fill="none" stroke-width="1.35" stroke-linejoin="round"/><text x="88" y="232" text-anchor="middle" fill="#26312f" font-size="15" font-weight="600">W1</text><path d="M128 205H241M128 205l6 -3v6Z M241 205l-6 -3v6Z" stroke="#344542" fill="none" stroke-width="1.35" stroke-linejoin="round"/><text x="184" y="232" text-anchor="middle" fill="#26312f" font-size="15" font-weight="600">L</text><path d="M241 205H329M241 205l6 -3v6Z M329 205l-6 -3v6Z" stroke="#344542" fill="none" stroke-width="1.35" stroke-linejoin="round"/><text x="285" y="232" text-anchor="middle" fill="#26312f" font-size="15" font-weight="600">W2</text><path d="M329 205H370M329 205l6 -3v6Z M370 205l-6 -3v6Z" stroke="#344542" fill="none" stroke-width="1.35" stroke-linejoin="round"/><text x="349" y="232" text-anchor="middle" fill="#26312f" font-size="15" font-weight="600">C</text></svg></figure>

The shoulder distance is **D**. The installed hub widths are **W1** and **W2**. The effective spacer length is **L**, and the required axial gap is **C**.

The dimensions must satisfy the following relationship.

**D = W1 + L + W2 + C**

Rearranging gives the length to specify.

**L = D − W1 − W2 − C**

Use the widths between the working faces shown in the section. If a hub has a flange or projection that extends past one of those faces, its catalog overall width may be the wrong input.

### Find the nominal length

Assume the assembly drawing gives these limits.

| Dimension | Nominal value | Permitted range |
|---|---:|---:|
| Shoulder distance, D | 2.5000 in. | 2.4990–2.5010 in. |
| Left hub width, W1 | 0.5000 in. | 0.4995–0.5005 in. |
| Right hub width, W2 | 0.7500 in. | 0.7495–0.7505 in. |
| Required axial gap, C | 0.0070 in. target | 0.0040–0.0100 in. |

Using the target gap, the nominal spacer length is:

**2.5000 − 0.5000 − 0.7500 − 0.0070 = 1.2430 in.**

A spacer made to 1.2500 in. would fill the entire nominal space between the hubs with the right hub pushed against its shoulder. That would eliminate the required gap.

The nominal length alone tells you little about the allowable machining tolerance. To find that, calculate the gap at both extremes of the assembly.

### Find the longest and shortest acceptable spacer

The smallest possible gap occurs with the shortest shoulder distance, the widest hubs and the longest spacer.

To preserve at least 0.0040 in. of clearance, calculate the maximum spacer length.

**Lmax = 2.4990 − 0.5005 − 0.7505 − 0.0040 = 1.2440 in.**

The largest possible gap occurs with the longest shoulder distance, the narrowest hubs and the shortest spacer.

To keep the gap at or below 0.0100 in., calculate the minimum spacer length.

**Lmin = 2.5010 − 0.4995 − 0.7495 − 0.0100 = 1.2420 in.**

The resulting dimensional requirement is **1.2430 ± 0.0010 in. between faces A and B**.

Check the result by putting both limits back into the assembly.

| Worst-case combination | Calculated gap | Acceptance |
|---|---:|---|
| Minimum shoulder distance, maximum hub widths, 1.2440 in. spacer | 0.0040 in. | Meets the minimum |
| Maximum shoulder distance, minimum hub widths, 1.2420 in. spacer | 0.0100 in. | Meets the maximum |

This calculation assumes that any mating part within its specified limits can be assembled with any conforming spacer. It also assumes that the stated dimensions represent effective seated widths. Any additional variation from seating, deformation or face geometry needs to be accounted for before using the full tolerance range.

### What happens if the required gap gets tighter?

Keep the same shoulder distance and hub tolerances, but change the permitted gap to 0.0060–0.0080 in.

The minimum gap now limits the longest spacer to 1.2420 in. The maximum gap calls for a spacer at least 1.2440 in. long.

**No single fixed spacer length can satisfy both conditions across all permitted combinations.** Even a spacer made exactly to the nominal length would leave too much variation in the completed assembly.

The design team could review the shoulder and hub tolerances, approve selective assembly with measured components or introduce an adjustable spacing feature. Each approach changes what purchasing must order and what receiving inspection must verify.

For interchangeable replacement parts, resolve this conflict before requesting a tighter machining tolerance on the sleeve.

## When bearing preload changes the calculation

A spacer between bearing rings deserves a separate check because the difference between inner-ring and outer-ring spacing can influence the bearing adjustment.

[NSK’s guidance on bearing preload](https://www.nsk.com/tools-resources/abc-bearings/preload/) describes position preload arrangements that use spacers and explains how bearing and spacer widths enter the adjustment procedure.

If the shaft section shows a paired bearing arrangement, identify which rings the sleeve contacts. Then check whether another spacer sits between the outer rings and whether the bearing set has an established mounting or adjustment specification.

Before ordering the replacement, obtain the applicable information for that assembly.

- Bearing designations and mounting orientation
- Identification of the inner-ring and outer-ring spacers, where present
- Approved spacer dimensions or the specified relationship between their widths
- Assembly condition and method used to verify the bearing adjustment

A matching overall length on one removed sleeve cannot establish the intended preload independently. The bearing manufacturer's procedure and the equipment designer's requirements determine which measurements matter.

If the spacer is part of a matched arrangement, preserve its identification and association with the other components. Ask for the approved replacement or adjustment requirements before treating it as an interchangeable fixed-length sleeve.

## What end-face requirements belong on the drawing?

Measure between the two ends on one side of the sleeve, then repeat on the opposite side. Both readings can meet the length tolerance and still differ enough to affect seating.

For the hypothetical sleeve, suppose one pair of opposing points measures 1.2422 in. and another measures 1.2438 in. Both readings fall inside the calculated length limits. The difference of 0.0016 in. still warrants investigation if the assembly requires the hubs to seat evenly.

Specify the face controls that correspond to the actual assembly requirement.

| Drawing requirement | What it controls | Practical inspection check |
|---|---|---|
| Length between A and B | Axial separation of the working faces | Measure across the specified seating areas |
| Flatness of a seating face | Form of the individual face | Evaluate the face across its working area |
| Parallelism of B relative to A | Orientation and form of B relative to the datum plane established from A | Establish the specified datum and evaluate B across the controlled surface |
| Perpendicularity of a face to the shaft-related datum axis | Orientation of the seating face relative to the defined axis | Establish the specified axis and evaluate the face relative to it |
| Chamfer or corner relief | Clearance around the mating corner | Compare the relief profile with the limiting mating geometry |

Select the datum according to how the assembly locates the sleeve. A face that seats against a fixed shoulder may be the appropriate reference for checking the opposite face. A sleeve located by a cylindrical feature may also require control relative to the axis established from that feature.

For incoming inspection, several length readings around the circumference can reveal variation worth investigating. A formal geometric tolerance requires an inspection method that evaluates the specified feature against its defined tolerance zone.

Keep the measuring contacts off chamfers, burrs and projecting pilots. Where a narrow annular face makes access difficult, agree on the measuring contact geometry and setup before ordering the part.

## What to send with a custom spacer RFQ

[LZZ Precision’s CNC turning service](https://www.lzz-cnc.com/capabilities/cnc-turning-service/) includes custom sleeves and reviews achievable limits against the drawing, workholding, tool access and inspection method.

For a spacer, a marked assembly section gives the supplier information that a standalone cylindrical model may omit. It shows which faces establish the installed spacing and which edges need clearance. That helps the supplier evaluate machining and inspection access while leaving the assembly requirements under the buyer's control.

For the sleeve in the worked example, you could put the following dimensional requirements in the RFQ.

> Finished distance between seating faces A and B shall be 1.2420–1.2440 in. Measure on the flat annular seating surfaces identified in the section view. Exclude edge chamfers from the measuring contacts. The assembled axial gap at the right shoulder shall be 0.0040–0.0100 in. under the specified seating condition. This spacer does not establish bearing preload.

Complete the part drawing with the approved material and condition, finished diameters, corner reliefs, applicable face controls and surface finish. Include the drawing revision, quantity and required inspection records.

Keep component acceptance and assembly acceptance separate. Receiving inspection can verify the sleeve against the finished part drawing. The assembled gap also depends on the shoulder locations, hub widths and actual seating conditions.

Before you order, mark A and B on the shaft section. Run the calculation for the smallest permitted gap, then for the largest. Where the two limits overlap, transfer that range to the sleeve drawing and show the inspector exactly where to measure.
