---
sourceId: "WB-T204-N1"
category: "technical-guides"
slug: "counterbore-vs-countersink"
title: "Counterbore vs countersink for a flush screw head"
seoTitle: "Counterbore vs Countersink for Flush Screw Heads"
description: "Match a screw head to its seat. Work through a 1/4-20 cover assembly to set recess depth, allow for tolerances and keep enough wall under a blind hole."
published: "2026-12-29"
image: {"src": "/media/cnc-guide-details-20261229/counterbore-vs-countersink-1200.webp", "width": 1200, "height": 800, "srcset": "/media/cnc-guide-details-20261229/counterbore-vs-countersink-480.webp 480w, /media/cnc-guide-details-20261229/counterbore-vs-countersink-840.webp 840w, /media/cnc-guide-details-20261229/counterbore-vs-countersink-1200.webp 1200w", "alt": "Two holes in a machined plate with a flat-bottomed counterbore on the left and a conical countersink on the right", "caption": "The flat ledge on the left supports a cylindrical head. The cone on the right matches the underside of a flat head screw.", "origin": "image-reference", "id": "aacg429-cover"}
sources: ["https://www.unbrako.com/images/downloads/engguide.pdf#page=16", "https://www.fastenal.com/content/product_specifications/SHCS.SS.01.pdf#page=1", "https://www.olympusmachining.com/tools/drill-point-calculator", "https://www.lzz-cnc.com/capabilities/cnc-milling-service/"]
---

Look under the screw head. A flat bearing surface calls for a **counterbore**. A conical surface needs a **countersink**. Either recess can bring the top of the head flush with the part if you size it for the fastener and leave enough material underneath.

The name “flat head” can be misleading. A flat head socket screw has a flat *top* and a tapered underside, so it takes a countersink. To recess a standard cylindrical socket head cap screw, you need a flat-bottomed counterbore.

Before you release the drawing, picture the joint in section. Where will the head make contact? How far above or below the face could it sit at the tolerance limits? How much material will remain under the seat and at the bottom of any blind hole?

Even when the head seats at the right height, the screw can bottom out in the housing before it clamps the cover.

## Counterbore vs countersink at a glance

| Feature | Counterbore | Countersink |
|---|---|---|
| Recess section | Cylindrical opening with a flat annular floor | Tapered opening with a conical seat |
| Typical fastener | Standard socket head cap screw | Flat head socket screw |
| Bearing contact | Flat underside of the head against the floor | Tapered underside against the cone |
| Main drawing controls | Recess diameter and depth | Major diameter and included angle |
| What determines head position | Head height relative to floor depth | Head profile relative to the machined cone |
| First material check | Thickness below the flat floor | Thickness at the narrow end of the cone and available bearing area |
| Drawing symbol | ⌴ | ⌵ |

Consider a removable cover that sits beneath a sliding component. A protruding screw head could obstruct movement. Both recess types could provide clearance, but changing from one to the other also changes the required screw, the contact surface and the dimensions that control the assembled height.

If the screw is already specified on the bill of materials, start with its dimensional drawing. If the hardware is still open for selection, compare how much room each head needs across the face and through the thickness of the cover.

## Which surface supports the screw head?

These two sections show the profiles you would see through the center of the assembly before fitting the screw. Neither sketch is to scale.

<figure style="margin:24px 0"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Screw seats in section" viewBox="0 0 400 193" style="display:block;width:100%;max-width:540px;height:auto;margin:auto;background:#fcfbf8;border-radius:10px;font-family:Arial,sans-serif"><text x="99" y="32" fill="#26312f" font-size="17" font-weight="650" text-anchor="middle">Counterbore</text><text x="99" y="62" fill="#26312f" font-size="14" font-weight="400" text-anchor="middle">Finished face</text><path d="M16 78H45V116H80V145H16Z" stroke="#344542" fill="#ced8d6" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><path d="M45 78V116H80" stroke="#a44021" fill="none" stroke-width="3" stroke-linejoin="round" stroke-dasharray="none"/><path d="M182 78H153V116H118V145H182Z" stroke="#344542" fill="#ced8d6" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><path d="M153 78V116H118" stroke="#a44021" fill="none" stroke-width="3" stroke-linejoin="round" stroke-dasharray="none"/><text x="99" y="171" fill="#a44021" font-size="14" font-weight="650" text-anchor="middle">Flat bearing floor</text><text x="301" y="32" fill="#26312f" font-size="17" font-weight="650" text-anchor="middle">Countersink</text><text x="301" y="62" fill="#26312f" font-size="14" font-weight="400" text-anchor="middle">Finished face</text><path d="M218 78H247L282 116V145H218Z" stroke="#344542" fill="#ced8d6" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><path d="M247 78L282 116" stroke="#a44021" fill="none" stroke-width="3" stroke-linejoin="round" stroke-dasharray="none"/><path d="M384 78H355L320 116V145H384Z" stroke="#344542" fill="#ced8d6" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><path d="M355 78L320 116" stroke="#a44021" fill="none" stroke-width="3" stroke-linejoin="round" stroke-dasharray="none"/><text x="301" y="171" fill="#a44021" font-size="14" font-weight="650" text-anchor="middle">Conical bearing seat</text></svg></figure>

### A counterbore supports a flat underside

The cylindrical recess provides clearance around the head. Its flat floor carries the underside of the screw head, leaving a smaller hole for the shank.

Two dimensions serve different purposes here. The diameter must clear the largest permitted head, while the depth determines how far the head sits below the outer face. Making the counterbore wider will not lower a head that is already resting on its floor.

Check the transition between the screw head and shank, too. An underhead fillet can interfere with the edge of the smaller hole. If that happens, the head may stop short of the bearing floor even though the nominal head diameter and height appear to fit.

A washer changes the calculation. Include its installed thickness in the height above the floor, and check its outside diameter against the available recess diameter.

### A countersink supports a tapered underside

A flat head screw seats against the sloping wall. Increasing the major diameter of a countersink at a fixed angle moves the seating position deeper into the part.

The included angle matters because it controls how the two tapered surfaces meet. An incompatible angle can concentrate contact near one edge of the head. Cutting deeper might bring the top of the screw level with the cover while leaving the contact problem unresolved.

For example, the [Unbrako Engineering Guide, flat head socket screws](https://www.unbrako.com/images/downloads/engguide.pdf#page=16) specifies an 82° included head angle with a tolerance of +0°/−2° for the illustrated inch-series screws. That tolerance belongs to the screw head. The machined countersink needs its own angle requirement.

If the fastener drawing specifies a different angle, use that specification to select the seat geometry. A 90° cutter is not an interchangeable substitute for an 82° seat simply because both tools produce conical recesses.

## How deep should the recess be for a flush screw?

Define what “flush” means in the assembly before assigning a machining depth. A cover under a moving part may allow the head to sit slightly below the surface while prohibiting any protrusion. A visible panel may also limit how far the head can sink.

The same note, “flush,” could leave the machinist guessing which tolerance to hold.

### Check the fastener dimensions first

Compare these two 1/4-20 screws. The dimensions below come from the manufacturers’ tables and all lengths are in inches.

| Fastener | Published head dimensions | What to check on the part |
|---|---|---|
| 1/4-20 standard socket head cap screw | Head diameter 0.354–0.375 in. Head height 0.244–0.250 in. | Clearance around the largest head and depth for the tallest head |
| 1/4-20 flat head socket screw | Maximum theoretical sharp head diameter 0.531 in. Nominal included angle 82°, +0°/−2° | Countersink profile, head seating and installed height |

The cylindrical head limits come from the [Fastenal stainless steel socket head cap screw product standard](https://www.fastenal.com/content/product_specifications/SHCS.SS.01.pdf#page=1). The flat head dimensions come from the [Unbrako inch-series dimensional table](https://www.unbrako.com/images/downloads/engguide.pdf#page=16).

The screws share a nominal thread size. Their head profiles call for different cuts, and the two specifications make no promise of equivalent strength, material or service performance.

For the flat head, the theoretical sharp diameter describes the intersection of the extended head surfaces. A physical head may have a rounded or truncated outer edge. Measuring that edge with calipers alone can give you the wrong basis for sizing the countersink.

### Calculate the counterbore depth at both tolerance limits

**Hypothetical worked example.** A machined cover uses a 1/4-20 socket head cap screw with the cylindrical head limits above. No washer is installed. The cover must clear a sliding component, so the buyer allows the screw head to sit between 0.000 and 0.010 in. below the finished face. Any protrusion is unacceptable.

Assume the proposed finished counterbore depth is 0.253 ±0.001 in., measured from that face.

For a head seated directly on the floor:

**Head recess below the face = counterbore depth − head height**

| Limit to check | Calculation | Installed head position |
|---|---|---|
| Tallest head in shallowest recess | 0.252 − 0.250 | 0.002 in. below the face |
| Shortest head in deepest recess | 0.254 − 0.244 | 0.010 in. below the face |

Both combinations meet the hypothetical requirement. The second reaches the acceptance limit exactly, leaving no additional allowance for effects outside the calculation.

What if the buyer allows the head to sit only 0.005 in. below the face? Head height alone varies by 0.006 in. across the published limits. Even a perfectly consistent counterbore depth could not keep every permitted head inside that narrower window.

The buyer would need to change the hardware limits, revise the installed-height requirement or establish an approved matching procedure. Tightening the milling tolerance alone cannot resolve the conflict.

### Calculate the countersink profile before checking actual fit

For a simple cone, the axial depth from the outer face to the intersection with the smaller cylindrical hole is:

**Cone depth = (major diameter − hole diameter) ÷ [2 × tan(included angle ÷ 2)]**

For a hypothetical alternative to the same cover, assume a 0.531 in. major diameter, a 0.281 in. clearance hole and an exact 82° included angle.

The geometric cone depth is approximately:

**(0.531 − 0.281) ÷ [2 × tan(41°)] = 0.144 in.**

That is the depth of the machined cone to the smaller hole. It does not guarantee that every permitted screw head will finish exactly level with the surface.

The calculation also shows why a countersink diameter tolerance matters. At 82°, increasing the major diameter by 0.010 in. moves the ideal cone profile approximately 0.0058 in. deeper. That change alone exceeds a 0.005 in. installed-height window.

Use the selected screw's head profile and applicable gaging requirements to check final seating. Where flushness is critical, define how the assembled head height will be verified.

## How much material remains beneath the screw seat?

Return to the hypothetical cover and assume its finished thickness is 0.322 ±0.002 in. The thinnest acceptable cover is therefore 0.320 in.

With the deepest permitted counterbore, the remaining thickness beneath its flat floor is:

**0.320 − 0.254 = 0.066 in.**

This is the local thickness of the annular material supporting the screw head. The clearance hole continues through its center.

For the alternative countersink, the nominal cone reaches about 0.144 in. into the cover. At minimum cover thickness, approximately 0.176 in. remains between the narrow end of that ideal cone and the back face. The cone requires a wider opening at the outer face, however, and its bearing surface is inclined.

These dimensions describe different cross-sections. Comparing the two thicknesses alone cannot establish which joint carries more load.

Suppose the design review requires at least 0.080 in. of material below a flat counterbore floor. The proposed counterbore fails by 0.014 in., even though its screw head passes the flushness check. A thicker cover or a different head style would be worth evaluating.

The countersink is a candidate if the hardware can change and the wider opening fits. Its bearing area and the required joint performance still need independent approval.

## Blind hole vs through hole: How much bottom thickness do you need?

A through hole exits the opposite face. A blind hole stops inside the part, leaving a bottom wall. Either can be used in an assembly with a recessed screw head.

In the cover example, the two hole types occur in different components. The screw passes through the cover and engages a blind tapped hole in the housing.

<figure style="margin:24px 0"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cover and blind hole in section" viewBox="0 0 400 384" style="display:block;width:100%;max-width:540px;height:auto;margin:auto;background:#fcfbf8;border-radius:10px;font-family:Arial,sans-serif"><text x="18" y="28" fill="#26312f" font-size="16" font-weight="650" text-anchor="start">Finished cover face</text><path d="M16 49H39V107H68V167H16Z" stroke="#344542" fill="#ced8d6" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><path d="M154 49H131V107H102V167H154Z" stroke="#344542" fill="#ced8d6" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><path d="M16 167H68V284L85 294L102 284V167H154V342H16Z" stroke="#344542" fill="#e4e5dd" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><path d="M16 167H68M102 167H154" stroke="#a44021" fill="none" stroke-width="3" stroke-linejoin="round" stroke-dasharray="none"/><path d="M68 173l-6 3 6 3M102 173l6 3 -6 3" stroke="#a44021" fill="none" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="none"/><path d="M68 181l-6 3 6 3M102 181l6 3 -6 3" stroke="#a44021" fill="none" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="none"/><path d="M68 189l-6 3 6 3M102 189l6 3 -6 3" stroke="#a44021" fill="none" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="none"/><path d="M68 197l-6 3 6 3M102 197l6 3 -6 3" stroke="#a44021" fill="none" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="none"/><path d="M68 205l-6 3 6 3M102 205l6 3 -6 3" stroke="#a44021" fill="none" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="none"/><path d="M68 213l-6 3 6 3M102 213l6 3 -6 3" stroke="#a44021" fill="none" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="none"/><path d="M68 221l-6 3 6 3M102 221l6 3 -6 3" stroke="#a44021" fill="none" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="none"/><path d="M62 225V247M108 225V247" stroke="#a44021" fill="none" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="85" y="83" fill="#26312f" font-size="14" font-weight="650" text-anchor="middle">Screw head</text><path d="M139 49H165V107H139" stroke="#a44021" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-dasharray="none"/><path d="M165 78H180" stroke="#a44021" fill="none" stroke-width="1" stroke-linejoin="round" stroke-dasharray="none"/><text x="186" y="83" fill="#26312f" font-size="14" font-weight="400" text-anchor="start">Counterbore depth</text><path d="M102 134H180" stroke="#a44021" fill="none" stroke-width="1" stroke-linejoin="round" stroke-dasharray="none"/><text x="186" y="139" fill="#26312f" font-size="14" font-weight="400" text-anchor="start">Through clearance hole</text><path d="M153 167H180" stroke="#a44021" fill="none" stroke-width="1" stroke-linejoin="round" stroke-dasharray="none"/><text x="186" y="172" fill="#26312f" font-size="14" font-weight="400" text-anchor="start">Cover-to-housing interface</text><path d="M109 205H180" stroke="#a44021" fill="none" stroke-width="1" stroke-linejoin="round" stroke-dasharray="none"/><text x="186" y="210" fill="#26312f" font-size="14" font-weight="400" text-anchor="start">Usable internal thread</text><path d="M109 236H180" stroke="#a44021" fill="none" stroke-width="1" stroke-linejoin="round" stroke-dasharray="none"/><text x="186" y="241" fill="#26312f" font-size="14" font-weight="400" text-anchor="start">Thread runout / tool allowance</text><path d="M102 268H180" stroke="#a44021" fill="none" stroke-width="1" stroke-linejoin="round" stroke-dasharray="none"/><text x="186" y="273" fill="#26312f" font-size="14" font-weight="400" text-anchor="start">Full-diameter drilled section</text><path d="M85 295H180" stroke="#a44021" fill="none" stroke-width="1" stroke-linejoin="round" stroke-dasharray="none"/><text x="186" y="300" fill="#26312f" font-size="14" font-weight="400" text-anchor="start">Drill point</text><path d="M85 320H180" stroke="#a44021" fill="none" stroke-width="1" stroke-linejoin="round" stroke-dasharray="none"/><text x="186" y="325" fill="#26312f" font-size="14" font-weight="400" text-anchor="start">Remaining bottom wall</text><text x="18" y="368" fill="#26312f" font-size="16" font-weight="650" text-anchor="start">Housing back face</text></svg></figure>

The counterbore depth is measured from the outer cover face. The housing hole depths are measured from the housing entrance. Keeping those references separate prevents an easy mistake when calculating screw penetration.

### Separate the three depths on the drawing

| Dimension | Where it ends | Why it matters |
|---|---|---|
| Recess depth | Counterbore floor or defined end of the countersink profile | Controls head position and the material left beneath the seat |
| Full-diameter drilled depth | End of the cylindrical portion before the drill point | Determines the available cylindrical hole depth |
| Total drill-tip depth | Deepest point reached by the drill | Determines the thinnest remaining bottom wall |

A tapped blind hole needs one more dimension, the usable full-thread depth. The tap's lead and thread runout can prevent the entire cylindrical hole from providing fully formed threads. Specify the required usable thread separately.

For a conventional conical drill point, the additional point length is approximately:

**Point length = drill diameter ÷ [2 × tan(point angle ÷ 2)]**

The [Olympus Machining drill point calculator](https://www.olympusmachining.com/tools/drill-point-calculator) describes the same distinction between full-diameter depth and tip travel. Actual tool geometry governs the finished bottom profile.

### Calculate the remaining wall from the deepest cut

Continue the hypothetical assembly with these housing assumptions:

- Minimum local housing thickness of 0.640 in.
- Maximum full-diameter drilled depth of 0.510 in.
- A 0.201 in. drill with an ideal 118° point.
- A project-specific minimum bottom wall of 0.060 in.

The drill point adds approximately 0.0604 in. beyond the cylindrical portion.

| Check | Calculation | Result |
|---|---|---|
| Maximum tip depth under the assumed geometry | 0.510 + 0.0604 | 0.5704 in. |
| Minimum remaining wall | 0.640 − 0.5704 | 0.0696 in. |
| Margin above the assumed wall requirement | 0.0696 − 0.0600 | 0.0096 in. |

The assumed geometry passes. If the minimum local housing thickness falls to 0.625 in., the remaining wall falls to approximately 0.0546 in. The same drilled hole now fails.

A calculation that ignored the drill point would incorrectly report 0.115 in. of remaining material in that thinner housing.

There is no universal minimum bottom thickness for every blind hole. The required wall depends on the material, loading, nearby cavities and whether the wall must contain fluid or maintain a seal. For a critical wall, specify the minimum remaining thickness or maximum permitted tip depth and account for the actual tool and machining tolerances.

## Will the screw clamp the cover before it bottoms out?

A deeper counterbore lets more of the same screw extend into the housing. Check that change whenever you adjust the recess to correct a protruding head.

Assume the hypothetical socket head cap screw has a maximum underhead length of 0.500 in. The minimum thickness between its bearing floor and the housing is 0.066 in., as calculated earlier.

That leaves the following maximum length of screw inside the housing.

**0.500 − 0.066 = 0.434 in.**

If the housing provides at least 0.450 in. of usable full thread, the simplified calculation leaves 0.016 in. between the maximum screw penetration and the end of that full-thread region.

Deepen the counterbore by another 0.020 in. and penetration increases to 0.454 in. The screw can now enter the incomplete-thread region before the head reaches the floor. The available clearance is no longer established.

Check the screw end geometry, thread runout and minimum required engagement before approving the assembly. A flat head screw also requires a fresh length calculation because its specified length generally includes the head.

## What to put on the drawing and inspection request

For a machined cover or housing, include a section through the screw seat and the mating hole. Use the finished surfaces as the measurement references wherever assembly clearance depends on finishing.

Put these details on the drawing or in the purchase specification.

- **Fastener identity.** Give the screw standard or approved part number, head style, thread and length.
- **Seat dimensions.** Specify counterbore diameter and depth, or countersink major diameter and included angle, with applicable tolerances.
- **Installed head position.** State the maximum allowed protrusion and depression relative to the finished face.
- **Remaining material.** Identify the minimum thickness beneath the seat and any protected bottom wall.
- **Blind-hole limits.** Separate usable thread depth, full-diameter depth and maximum drill-tip depth where each affects acceptance.

[LZZ Precision’s CNC milling service](https://www.lzz-cnc.com/capabilities/cnc-milling-service/) covers custom housings, mounting faces and hole patterns. For a drawing review, include the selected screw specification alongside the part section so the recess and the available wall thickness can be evaluated together.

When the first cover arrives, measure the recess and fit the specified screw under the agreed assembly conditions. Measure head height from the finished face. Make sure the cover clamps against the housing and measure the bottom wall separately. A flush head tells you little about either of those last two conditions.
