---
sourceId: "WB-T382-N2"
category: "technical-guides"
slug: "dowel-pin-hole-tolerance-removable-instrument-blocks"
title: "Dowel Pin Hole Tolerance: Which Hole Locates a Removable Instrument Block?"
seoTitle: "Dowel Pin Hole Tolerance for Removable Instrument Blocks"
description: "Size the retaining and slip-fit holes for a removable instrument block. A 1/4-inch example shows how two dowels can bind even when both holes meet size limits."
published: "2026-12-31"
image: {"src": "/media/cnc-guide-details-20261231/dowel-pin-hole-tolerance-removable-instrument-blocks-1200.webp", "width": 1200, "height": 800, "srcset": "/media/cnc-guide-details-20261231/dowel-pin-hole-tolerance-removable-instrument-blocks-480.webp 480w, /media/cnc-guide-details-20261231/dowel-pin-hole-tolerance-removable-instrument-blocks-840.webp 840w, /media/cnc-guide-details-20261231/dowel-pin-hole-tolerance-removable-instrument-blocks-1200.webp 1200w", "alt": "Two locating pins in a machined base beside a removable block with two matching holes", "caption": "Design example. The pins stay in the base when the block comes off. The spacing between holes matters as much as their diameter.", "origin": "image-reference", "id": "a85et6n-cover"}
sources: ["https://www.wmberg.com/resources/blogs/dowel-pin-design-guide", "https://www.carrlane.com/product/locating-pins/locating-pins", "https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-high-precision-cnc-milling-manufacturer/", "https://www.lzz-cnc.com/machined-parts/"]
---

When technicians lift the instrument block off its base, where should the pins stay? If they stay in the base, specify a retaining fit there and a controlled slip fit in the removable block. To set the dowel pin hole tolerance, start with the tightest combination. Subtract the largest permitted pin diameter from the smallest finished hole diameter.

At the other end of the clearance range, a block can slide on easily yet leave a sensor or optical bore too far off center. The alignment you need after reassembly sets the upper limit.

**If the pins travel with the removable block, reverse the fit assignments.** If a separate pilot or shoulder already establishes the block’s position, review the dowels’ locating functions before assigning close fits to both holes.

The design engineer should confirm the pin standard, removal method and allowable movement before releasing the hole dimensions for machining.

## Which hole holds the pin, and which one guides the block?

Consider a removable block carrying a sensor above a machined instrument base. The technician lifts the block away for service and reinstalls it without disturbing the base.

A section through one dowel should make three relationships clear.

| Interface | Intended function | What the drawing needs to define |
|---|---|---|
| Pin and base hole | Keep the pin in the base during removal | Retention method, finished hole limits and engagement depth |
| Exposed pin and block hole | Guide the block into position and allow withdrawal | Finished hole limits, working engagement and entry geometry |
| Block face and base face | Establish the seated height and orientation | Contact surfaces, applicable geometric controls and clearance around the pin ends |

Both holes contribute to locating the block. The fixed hole establishes where the pin stands relative to the base. The removable hole determines how the block fits around that pin.

[WM Berg’s dowel pin design guide](https://www.wmberg.com/resources/blogs/dowel-pin-design-guide) distinguishes press-fit pins installed with a press from slip-fit applications that permit insertion and removal without tools. A single straight pin can serve both functions when its two mating holes have different limits.

For routine hand removal, specify whether the technician must be able to lift the block directly off the pins or may use an extraction tool. A fit that meets an occasional maintenance requirement may be unsuitable for a block removed several times during a shift.

Also check which component is easier to replace if the locating interface wears. That decision may affect where the pins stay and whether a replaceable locating element belongs in the design.

## How tight should the removable dowel hole be?

Start with the actual pin diameter limits. A nominal 1/4-inch dowel designation alone leaves too much information missing to select the hole.

Obtain the pin manufacturer’s part number and dimensional specification, or identify the applicable standard and series. Confirm whether the diameter limits apply along the entire working length. A headed locating pin, for example, may have different dimensions for its mounting shank and locating head.

For a straight cylindrical pin, use the following calculations. All dimensions must describe the parts in their finished condition.

| Check | Calculation | What it tells you |
|---|---|---|
| Minimum diametral clearance | Smallest hole − largest pin | Whether the tightest permitted size combination has room to slide |
| Maximum diametral clearance | Largest hole − smallest pin | How much diameter difference the loosest combination permits |
| Minimum interference at the fixed end | Smallest pin − largest retaining hole | Whether every permitted size combination provides interference |
| Maximum interference at the fixed end | Largest pin − smallest retaining hole | The greatest interference the installation must accommodate |

Positive minimum clearance establishes a size allowance for removal. Hole position, axis alignment, surface condition and engagement length still affect whether the parts slide together.

For a press-retained pin, the design engineer must also evaluate whether the interference range is appropriate for the materials, surrounding wall thickness and insertion depth. The arithmetic alone cannot establish retention force or predict distortion around a thin section.

### A worked example with a 1/4-inch dowel

The following is a **hypothetical drawing review**. All dimensions and acceptance limits are assumed for this example. They are neither catalog recommendations nor measured production results.

Suppose the instrument base retains two straight round pins. The removable block carries a sensor bore whose position must be checked following service.

The proposed drawing specifies these finished diameters.

| Feature | Minimum diameter | Maximum diameter |
|---|---:|---:|
| Dowel pin | 0.2501 in | 0.2502 in |
| Retaining hole in base | 0.2498 in | 0.2499 in |
| Removable hole in block | 0.2504 in | 0.2506 in |

For the base, the minimum interference is 0.2501 − 0.2499 = **0.0002 in**. The maximum is 0.2502 − 0.2498 = **0.0004 in**.

For the removable block, the minimum diametral clearance is 0.2504 − 0.2502 = **0.0002 in**. The maximum is 0.2506 − 0.2501 = **0.0005 in**.

At the loosest size combination, an ideal round hole centered over its pin has 0.00025 in of radial clearance. Its center could move from one extreme to the opposite extreme over a distance of 0.0005 in if no other feature restricted that movement.

That distinction matters when a drawing limits the shift between any two installations in the test. Using half the diametral clearance as the full possible movement would understate the available travel.

Suppose the designer allows only 0.0003 in of change in the sensor bore’s X position across all installations. The calculated clearance range gives no assurance that this requirement will be met. The second locator, the seating conditions and the sensor bore’s distance from the pins all influence the result.

Before tightening the hole limits, see how much variation in pin spacing the two holes can accommodate together.

## Why can two correctly sized dowel holes still bind?

With two round pins, each removable hole must accommodate its corresponding pin at the same time. A difference between the pin spacing and hole spacing consumes some of the available clearance.

Return to the hypothetical block. Assume the following conditions for a simplified check.

- Both pins are at their maximum diameter of 0.2502 in.
- Both removable holes are at their minimum diameter of 0.2504 in.
- The pin axes and hole axes are parallel, and the features are perfectly round.
- The only discrepancy is along the line joining the two centers.

Each hole has 0.0001 in of radial clearance. Together, the two holes can accommodate up to 0.0002 in of center-distance mismatch in this idealized arrangement.

If the installed pins are 2.0000 in apart and the block holes are 2.0003 in apart, the mismatch is 0.0003 in. That exceeds the available allowance by 0.0001 in.

**Every diameter can pass inspection while the block fails to assemble.**

Keep the same diameters and move the block holes to 2.0001 in apart. The mismatch falls to 0.0001 in. The idealized pair can now slide together, though the spacing error has used some of the available clearance.

This calculation screens a single direction of error. A real drawing review must also consider transverse displacement, angular error over the engagement length, feature form and the applicable datum references. A position tolerance expressed as a diametral zone cannot be substituted directly for the center-distance mismatch in this example.

### When a round pin and a diamond pin make sense

If the first round pin establishes the block’s in-plane position and the second pin primarily controls rotation, the designer can consider a relieved diamond locator at the second position.

[Carr Lane’s locating pin technical information](https://www.carrlane.com/product/locating-pins/locating-pins) describes a round pin that locates in two axes and a diamond pin that locates in one. The relief allows the pair to accommodate spacing variation while retaining control in the direction needed to orient the part.

For the hypothetical block, the relief would accommodate variation along the line joining the pin centers. The working contact surfaces would restrict movement across that line.

This arrangement changes the locator geometry and its inspection requirements. The designer must specify the diamond pin’s orientation, working width and mating hole limits. A standard round dowel with a larger second hole gives additional freedom in both directions and can increase rotational movement.

Where the sensor sits well beyond the second pin, even a small change in the block’s angle can produce a noticeable displacement at the sensor. Include the sensor’s location in the review before choosing between the two arrangements.

## What should the instrument block drawing show?

Both bores can pass a diameter check and still put the instrument in the wrong place. The drawing needs to show the machinist and inspector how the bores relate to the working features.

### Show the actual seating face

Identify the face that contacts the instrument base after assembly. If the block seats on a raised land or a narrow shoulder, identify that surface in the section view.

For a blind locating hole, compare its usable depth with the maximum exposed pin length. Allow for the pin end geometry and the bottom of the hole. The block should reach its intended seating face without resting on the pin tip.

LZZ’s [milled instrument blocks and brackets gallery](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-high-precision-cnc-milling-manufacturer/) illustrates a machined block with bores and identifies contact surfaces and alignment references as drawing-review considerations. A similar part photograph can help communicate the overall shape. The mating section supplies the dimensions needed to evaluate the locating interface.

### Relate the dowel holes to the working feature

For the sensor block, show how the sensor bore center relates to the seating face and locating pattern. Provide corresponding references on the base drawing or an approved interface drawing.

Specify which dimensions apply after coating or other finishing operations. If the bore receives a finish, identify the required final diameter and whether that finish is permitted on the working surface.

Where pin alignment is critical, define the installed condition to be inspected. Measuring the base holes before pin installation may leave the actual position of the exposed locating surfaces unverified.

### Define what must be interchangeable

A block that always returns to its original base presents a different acceptance question from a replacement block that must fit any base in the field.

For matched assemblies, identify the mating components in the inspection record. For interchangeable blocks, establish the permitted variation across both part drawings and define how representative combinations or functional gauges will verify compatibility.

A hand-selected pair that fits tells you very little about how the next block will fit a different base.

## How do you verify alignment after repeated removal?

Measure the feature whose position matters to the instrument. For the hypothetical sensor block, that means recording the sensor bore center relative to a reference that stays with the base throughout the test.

Record initial alignment and repeatability separately. A block can return to the same wrong position every time. It can also start in the correct position and shift after each removal.

A practical reassembly procedure is to:

1. Verify the finished hole sizes and installed pin locations against the approved drawings.
2. Seat the block using the specified assembly method and record the initial sensor bore coordinates.
3. Remove the block completely, leaving the pins in their designated component.
4. Reinstall it using the same agreed procedure and measure the bore again from the unchanged base reference.
5. Repeat for the specified number of cycles, recording any binding, incomplete seating or pin movement.
6. Compare the recorded positions with both the absolute alignment requirement and the permitted variation between installations.

For the hypothetical 0.0003 in X-direction requirement, define the result as the largest recorded X coordinate minus the smallest recorded X coordinate across the agreed installations. Include the initial installation if the acceptance plan calls for it.

The following blank record shows what the inspection agreement could require.

| Record field | Information to retain |
|---|---|
| Assembly identification | Block, base and pin identifiers, drawing revisions |
| Test conditions | Measurement reference, temperature, equipment and assembly procedure |
| Each installation | Cycle number, X and Y coordinates, seating condition and removal observations |
| Calculated result | Maximum minus minimum for each controlled coordinate |
| Acceptance | Approved limits, measurement decision rule and disposition |

Agree on the measurement uncertainty appropriate to the acceptance limit. If the inspection method cannot reliably distinguish the permitted movement from measurement variation, the test cannot settle whether the block passes.

For frequently serviced instruments, specify whether acceptance covers initial reassembly, a defined service-cycle test or both. A short initial test establishes limited evidence about the fit as delivered. Wear over the expected service interval requires its own verification conditions.

## What to include in a machining quote request

LZZ offers [custom machined parts made to customer drawings](https://www.lzz-cnc.com/machined-parts/), including blocks with locating faces, bores and hole patterns. Providing the mating interface alongside the block drawing gives the machining team a basis for reviewing which features need close control and which inspection results the order requires.

Include the approved pin specification, the fixed and removable hole limits, a section through the assembled pin, the locating pattern and the allowable movement of the instrument’s working feature. Identify who supplies the pins and mating base, and whether the order includes an assembled reinstallation test.

If only the block is available for inspection, agree on the dimensional checks that can be completed independently and reserve the assembled repeatability decision for the party with access to the mating hardware.

Before releasing the drawing, settle three questions with the designer. **Where do the pins stay? How does the block come off? How far may the working feature move when the block goes back on?** Use those answers to judge whether the proposed hole tolerances will work in service.
