---
sourceId: "WB-T205-N2"
category: "technical-guides"
slug: "thread-relief-at-turned-shoulder"
title: "Thread Relief at a Turned Shoulder: Will the Nut Seat Fully?"
seoTitle: "Thread Relief at a Turned Shoulder: Will the Nut Seat?"
description: "Compare thread runout with the nut entrance on a 1/2-20 shaft. Work out full thread engagement and check what a relief groove does to the shaft section."
published: "2026-12-31"
image: {"src": "/media/cnc-guide-details-20261231/thread-relief-at-turned-shoulder-1200.webp", "width": 1200, "height": 800, "srcset": "/media/cnc-guide-details-20261231/thread-relief-at-turned-shoulder-480.webp 480w, /media/cnc-guide-details-20261231/thread-relief-at-turned-shoulder-840.webp 840w, /media/cnc-guide-details-20261231/thread-relief-at-turned-shoulder-1200.webp 1200w", "alt": "Turned shaft with a smooth relief groove between the shoulder and the external thread", "caption": "Design example. The groove gives the threading tool room to withdraw before it reaches the shoulder.", "origin": "image-reference", "id": "aeqvd8g-cover"}
sources: ["https://www.asme.org/codes-standards/find-codes-standards/b1-1-unified-inch-screw-threads-un-unr-thread-form", "https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-operator%27s-manual---2011.pdf#page=292", "https://stuff.mit.edu/afs/athena/course/2/2.75/fundamentals/FUNdaMENTALs%20Book%20pdf/FUNdaMENTALs%20Topic%205.PDF#page=46", "https://www.asme.org/codes-standards/find-codes-standards/b1-2-gages-gaging-unified-inch-screw-threads", "https://www.asme.org/codes-standards/find-codes-standards/b1-3m-screw-thread-gaging-systems-dimensional-acceptability-inch-metric-screw-threads-un-unr-unj-m-mj", "https://www.lzz-cnc.com/capabilities/cnc-turning-service/"]
---

A nut can stop short of a turned shoulder even when the shaft passes its thread gage check. Consider a thread relief groove if the nut needs more travel than the finished external thread allows, even with a controlled tool exit. If the nut clears both the incomplete threads and the shoulder radius, controlled thread runout may be enough.

Draw the nut where it needs to sit. Can its bearing face reach the shoulder without its internal threads catching on the unfinished profile? The space left between those profiles determines how much room the threading tool has to withdraw.

On a loaded shaft, a relief groove also removes material right where the diameter changes. For repeated bending, tension or torque, review the groove diameter and corner radii for stress concentration before releasing the drawing.

If the nut stops short, the assembly can work loose. A groove that lets it seat may weaken the shaft. Both risks belong in the drawing review.

## What prevents a nut from seating against a shoulder?

When a threading tool approaches a larger shaft diameter, it needs room to withdraw without cutting into the shoulder. During withdrawal, the thread profile may gradually become shallower. This transition is called thread runout.

The last visible thread near the shoulder may have enough form to guide the nut partway forward but insufficient depth for the mating internal thread to advance any farther.

A second interference point is the radius where the smaller shaft diameter meets the shoulder. Even if the threads clear, the inner edge of the nut can contact that radius before its flat bearing surface reaches the shoulder.

Either interference can feel like a tight nut. The point where it stops helps narrow down which feature to measure.

| What happens during assembly | Possible cause | What to check |
|---|---|---|
| The nut turns freely along the shaft and stops just before the shoulder | Incomplete external threads enter the nut's working thread | End of full thread relative to the shoulder |
| The nut reaches the thread end but leaves a gap at the bearing face | Shoulder radius interferes with the nut entrance | Radius and nut entrance profile in section |
| The nut binds well before reaching the transition | Thread size, damage, burrs or finish may be involved | Thread gage results and finished thread condition |
| One approved nut seats and another stops short | Differences in entrance geometry or available clearance | Permitted dimensions of both mating parts |

These symptoms help locate the interference. Measure the mating features before deciding which part, if either, is out of tolerance.

## Which three dimensions determine whether the nut will seat?

Show three dimensions separately in the shoulder detail. They tell the machinist how much usable thread to leave, where the tool can exit and where the nut must sit.

### 1. Full thread length

Full thread length is the axial extent over which the required thread profile is available. Identify where that usable length begins at the free end and where it finishes near the shoulder.

For example, an external thread designation of `1/2-20 UNF-2A` identifies a nominal half-inch Unified fine thread with 20 threads per inch and an external thread class of 2A. The designation alone does not tell the shop how close the last complete thread must be to the shoulder.

[ASME B1.1](https://www.asme.org/codes-standards/find-codes-standards/b1-1-unified-inch-screw-threads-un-unr-thread-form) covers Unified inch thread forms, series, classes, allowances, tolerances and designations. The part drawing still needs to locate the functional thread relative to the assembly surfaces.

Check how the drawing defines its thread length. If the dimension runs from the end of the shaft to the shoulder, establish how much of that distance the entrance chamfer and thread runout can occupy.

### 2. Thread runout distance

Measure the shoulder-side transition along the shaft axis. For a seating check, the critical distance runs from the shoulder face to the nearest point where the required external thread is complete.

That distance can include the tool withdrawal region and any unthreaded land between the thread and the shoulder.

The pitch provides a useful scale for discussing tool withdrawal. For a single-start 20 TPI thread, one revolution advances the tool 0.050 in. The actual distance required depends on the threading method, tool geometry, control settings and available clearance.

A fixed allowance expressed in pitches can serve as a preliminary machining estimate. It cannot establish that a particular nut will seat.

### 3. Nut bearing-face position

Locate the nut face at its required position in the finished assembly. For direct seating, the bearing face should contact the shoulder. If a washer or another component sits between them, use its installed thickness and tolerances when locating the nut.

Next, examine the entrance on the shoulder-facing side of the nut. A countersink, chamfer or counterbore may provide clearance over part of the shaft transition.

The available clearance depends on both depth and diameter. A deep chamfer can still interfere where it narrows toward the internal thread. Overlaying the two profiles in a sectional drawing reveals interference that a single axial dimension can miss.

## How much thread relief does a 1/2-20 shaft need?

Consider a **hypothetical turned shaft and mating nut**. The following dimensions illustrate a drawing review. They are assumed design inputs, not standard relief dimensions or measured production results.

The nut must bear directly against a flat shoulder. The assembly designer requires at least 0.350 in. of complete thread engagement in the seated position.

| Drawing or assembly input | Assumed value |
|---|---:|
| External thread | 1/2-20 UNF-2A |
| Mating internal thread | 1/2-20 UNF-2B |
| Distance from shaft end to shoulder | 0.600 in. |
| Maximum incomplete thread at the free end | 0.050 in. |
| Maximum distance from shoulder to complete external thread | 0.100 in. |
| Minimum effective nut entrance clearance over the shaft transition | 0.060 in. |
| Available complete internal thread length | 0.375 in. |
| Required complete thread engagement | 0.350 in. |

Assume the shoulder radius clears the nut, the thread sizes conform and the nut entrance has been checked against the shaft profile. The nut's effective entrance clearance represents the distance over which its opening can accommodate the actual transition geometry.

### Check the available external thread

At 20 threads per inch, the pitch is

**1 ÷ 20 = 0.050 in.**

The assumed shoulder-side transition occupies two pitches. Subtract both incomplete regions from the shaft's threaded portion.

**0.600 − 0.050 − 0.100 = 0.450 in. of complete external thread**

Both the shaft and the nut have more than the required 0.350 in. of complete thread. That still leaves one question. Do those lengths overlap when the nut is seated?

### Check the final nut position

The transition extends 0.100 in. from the shoulder. The nut entrance accommodates only 0.060 in. of that transition.

**0.100 − 0.060 = 0.040 in. of potential interference**

At those limits, the nut stops before it reaches the shoulder, even though there is enough complete thread farther along the shaft.

The 0.040 in. difference identifies the axial clearance shortfall in this simplified example. Predicting an actual assembled gap requires the detailed thread and entrance profiles.

### Change one condition and check again

Suppose the turning process can limit the distance from the shoulder to complete thread to 0.040 in. while maintaining the specified thread form and clearing the shoulder.

The same nut now has an axial clearance margin of

**0.060 − 0.040 = 0.020 in.**

The available complete external thread increases to 0.510 in. In the seated position, the nut's assumed 0.375 in. of complete internal thread lies between 0.060 and 0.435 in. from the shoulder. The complete external thread extends from 0.040 to 0.550 in. from that face.

The two complete thread regions overlap by 0.375 in., exceeding the assumed engagement requirement by 0.025 in.

With those conditions satisfied, the designer can accept controlled runout without a separate groove. The shop still needs to demonstrate that it can hold the proposed limit, and the assembly check must confirm radial clearance and face contact.

## Should you use a relief groove or controlled CNC threading runout?

The choice depends on how the shop can create the required end profile and how much material the shaft must retain.

### Use controlled runout when the mating part provides clearance

Controlled runout is a practical option when the nut entrance accommodates the entire transition at the limiting dimensions. Specify the maximum permitted distance from the shoulder to complete thread and leave the machining method open where the design permits.

During CNC threading, the control can influence where the tool begins to withdraw and how the thread ends. The [Haas lathe operator's manual](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-operator%27s-manual---2011.pdf#page=292), for example, illustrates the relationship between the programmed endpoint, thread lead and chamfer settings for a threading stroke.

That is a machine-specific example. A programmed endpoint at the shoulder does not establish that the finished thread remains complete up to that face.

For the shaft in this example, can the machinist consistently hold the transition to 0.040 in. or less without cutting into the shoulder?

### Use a relief groove when the tool needs a clear exit

A circumferential undercut gives the threading tool space to finish its pass and withdraw. A properly sized groove can also provide clearance for the nut's internal thread as the nut approaches the shoulder.

Include the following features in an enlarged drawing section.

- Groove width and its axial location relative to the shoulder.
- Groove diameter with upper and lower limits.
- Corner radii and the permitted transition into the shoulder.
- Minimum complete thread length and its position.
- Required shoulder bearing area and any applicable surface finish.

The upper diameter limit helps establish whether the tool and mating thread have clearance. The lower diameter limit protects the remaining shaft section. The width must accommodate the tool exit without consuming too much usable thread.

A wider groove can reduce engagement when the nut is seated. Repeat the overlap calculation after adding the groove, particularly when the nut is short or the threaded portion is close to its minimum length.

### Reconsider the mating part when neither option works

If the tool cannot achieve the required runout and the shaft cannot tolerate the proposed undercut, examine the nut entrance or the assembly layout.

A controlled counterbore in a custom nut may clear the transition. A spacer may move the nut away from the shoulder if the assembly permits a different load path and installed position.

Either change can reduce available engagement or bearing area. Check the revised assembly before approving a change to the mating component.

## How deep can a thread relief groove be on a loaded shaft?

There is no universal groove depth that establishes acceptable shaft strength. The minimum remaining diameter, corner radius, material condition and actual loading determine whether a proposed profile is suitable.

A groove can improve seating and permit a generous transition radius, but excessive material removal increases stress in the remaining section. [MIT's shaft design guidance](https://stuff.mit.edu/afs/athena/course/2/2.75/fundamentals/FUNdaMENTALs%20Book%20pdf/FUNdaMENTALs%20Topic%205.PDF#page=46) discusses this trade-off for grooved shoulders and the importance of stress concentrations in fatigue assessment.

For a solid circular shaft under the same bending moment, nominal bending stress varies inversely with the cube of the diameter. A hypothetical reduction from 0.450 to 0.425 in. gives a nominal stress ratio of

**(0.450 ÷ 0.425)³ ≈ 1.19**

That is approximately a 19% increase in nominal bending stress before accounting for the local geometry. It does not predict fatigue life or establish an acceptable groove diameter.

For a shaft carrying repeated loads, review the groove root and adjacent thread roots under the applicable load cases. Specify the approved minimum diameter and radii on the drawing so that a machining adjustment cannot silently change the structural design.

## How do you verify that the finished nut seats fully?

Use separate checks for thread conformity, shoulder geometry and assembled seating. Each answers a different acceptance question.

| Inspection | What to verify | Evidence to retain when required |
|---|---|---|
| External thread gaging | Conformity to the specified thread requirements | Thread designation, applicable gage identification and results |
| Shoulder profile inspection | End of complete thread, groove dimensions, corner radii and shoulder position | Dimensioned profile or measured results against drawing limits |
| Assembly check | Nut reaches its intended position and contacts the required bearing surface | Mating-part identification, assembly condition and seating result |

For Unified inch threads, [ASME B1.2](https://www.asme.org/codes-standards/find-codes-standards/b1-2-gages-gaging-unified-inch-screw-threads) describes applicable gages and their use. [ASME B1.3](https://www.asme.org/codes-standards/find-codes-standards/b1-3m-screw-thread-gaging-systems-dimensional-acceptability-inch-metric-screw-threads-un-unr-unj-m-mj) establishes thread acceptance criteria for specified gaging systems. Identify the applicable editions and acceptance system in the purchasing or drawing requirements.

A GO thread ring gage can help establish functional thread conformity over the required length. Its entrance geometry may differ from the production nut's entrance. Passing the specified gaging checks leaves the seating question open.

For the shoulder profile, an optical comparator or suitable measuring system can help locate the thread transition and check the groove against the enlarged section. Agree on how the last complete thread will be identified before inspecting production parts.

For the assembly check, use a mating nut of the approved design and revision. Clean both components, inspect for burrs and evaluate them in the specified finished condition. Apply the agreed assembly procedure and check the bearing face for the permitted gap or contact pattern.

If the nut binds early, investigate the interference before applying additional torque. A rising torque reading alone cannot establish shoulder contact.

One successful sample demonstrates that the tested pair fits. Where interchangeable assembly matters, verify the limiting profiles or use an approved functional fixture that represents the relevant clearance limits.

## What should the drawing show before the shaft goes to turning?

[LZZ Precision's CNC turning service](https://www.lzz-cnc.com/capabilities/cnc-turning-service/) identifies shoulder positions, axial lengths, complete thread designations and mating connections as inputs for reviewing turned parts. Providing the nut section alongside the shaft drawing gives the machining team a way to assess tool clearance against the actual seating requirement.

For the hypothetical 1/2-20 shaft, a drawing review should resolve four points before production.

1. **Locate the bearing face.** Show the shoulder in section with the nut in its seated position and identify the required contact area.
2. **Control the thread end.** Define the maximum permitted transition and the minimum complete thread engagement. If a groove is required, dimension its approved profile.
3. **Protect the shaft section.** State the minimum remaining diameter and permitted corner radii wherever strength limits the machining options.
4. **Define acceptance.** Specify the thread gaging requirements, the shoulder dimensions to record and the assembly check for seating.

Start by overlaying the shaft's maximum permitted transition and the nut's minimum available entrance clearance. If the profiles clear and the required threads overlap, retain the simpler approved geometry. If they interfere, revise the thread exit or mating part and repeat both checks before releasing the drawing.
