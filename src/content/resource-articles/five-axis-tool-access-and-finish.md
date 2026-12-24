---
sourceId: "G04-A2"
category: "technical-guides"
slug: "five-axis-tool-access-and-finish"
title: "Design for five-axis CNC tool access and surface finish"
seoTitle: "Five-Axis CNC Tool Access, Fixtures and Curved Finish"
description: "Decide between indexed and simultaneous five-axis machining. Review undercuts, fixture clearance, thin sections, curved finish and alloy condition."
published: "2026-12-24"
image: {"id": "g04-a2-cover", "src": "/media/evidence/five-axis-operation-1600.webp", "width": 1600, "height": 1200, "alt": "Machined metal workpiece on a rotary trunnion beneath the spindle", "caption": "A tool that clears the workpiece may still bring the holder into contact with a clamp as the table tilts.", "origin": "original-photo", "srcset": "/media/evidence/five-axis-operation-480.webp 480w, /media/evidence/five-axis-operation-800.webp 800w, /media/evidence/five-axis-operation-1200.webp 1200w, /media/evidence/five-axis-operation-1600.webp 1600w"}
sources: ["https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-3-PLUS-2-READ.htm", "https://www.protolabs.com/services/cnc-machining/cnc-milling/design-guidelines/", "https://www.lzz-cnc.com/capabilities/5-axis-cnc-machining/", "https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-REF-3D-STEEP-SHALLOW-COLLISION-AVOIDANCE.htm", "https://www.lzz-cnc.com/machined-parts/machining-examples/five-axis-machining-multi-face-parts/", "https://www.lzz-cnc.com/machined-parts/machining-examples/29-inch-display-housing-cnc-machining/", "https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1", "https://www.timet.com/documents/datasheets/alpha-and-beta-alloys/timetal-6-4.pdf", "https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf", "https://www.lzz-cnc.com/quote/"]
---

## Quick Answer

Use simultaneous five-axis machining when the cutter must change orientation during a cut to follow a blade or passage or clear an obstruction. For angled faces and holes with a clear approach and exit, indexed 3+2 machining is simpler to program. To choose between 3+2 and simultaneous five-axis machining, model the holder, the full blank and the fixture in their actual positions. Tilting the cutter clear of a wall can bring the spindle into a clamp. For thin or curved features, specify what supports the part during finishing and how to measure it after unclamping.

## When does the cutter have to tilt while cutting?

When comparing 3+2 vs simultaneous 5 axis machining, trace the tool axis from entry to exit. Indexed 5 axis machining holds a fixed tool angle during the cut. A simultaneous toolpath changes orientation as it moves over the surface. We check clearance along the entire path, including the moves between cuts. If you would accept a radius change, mark which corner the mating part clears, and we can offer the simpler route.

For an angled bore, the drill needs a clear path along the bore axis. If the machine can hold that angle and the drill fits, indexing is enough. In indexed 3+2 machining the rotary axes move between cutting positions and stay locked during the cut itself. The [Autodesk 3+2 roughing guide](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-3-PLUS-2-READ.htm) shows one way to plan cuts from several fixed orientations.

[Protolabs’ milling guidelines](https://www.protolabs.com/services/cnc-machining/cnc-milling/design-guidelines/) list off-axis holes as an example of indexed 3+2 work. When comparing quotes for a part with angled holes and a curved passage, ask which operation requires continuous tilt. A supplier may be able to drill every hole by indexing yet need simultaneous motion to finish the passage.

On a blade or rounded passage, the only workable path may require the cutter to tilt as it advances. In that case, simultaneous five-axis motion holds the needed angle or steers clear of a collision during the cut. That motion takes extra programming and verification time. A smooth contour cut with a ball end mill does not always need continuous tilt. If the area is reachable and a fixed direction gives an acceptable surface, the simpler toolpath wins.

A compound shape often mixes 3+2 and simultaneous five-axis machining on the same machine. We rough open regions from fixed orientations with shorter, stiffer tools and keep the changing tool direction for the part of the curved surface that needs it. Where the paths meet, look for a witness mark or a change in texture. Your drawing should tell the shop which region needs an uninterrupted working surface or a measured blend.

Describe what the surface has to do before specifying a machine. If an edge needs a smooth approach for a seal or a rotating interface, mark the area and set the profile and finish. Where a process or qualification is required for contract reasons, state it on its own line so the shop can tell it apart from a preference for fewer setups. We look at both when we review a [five-axis CNC machining drawing](https://www.lzz-cnc.com/capabilities/5-axis-cnc-machining/).

## Can the holder reach the undercut?

For 5 axis machining undercuts, start with the tightest one and put the cutter, its neck and the holder in the same section. The tip can reach a point in your model while the rest of the tool assembly hits stock, a wall or a clamp, and a rotating table makes that clearance better or worse. Your 5 axis machining tool access check covers the approach, the cut, the exit and the move to the next position.

At the deepest undercut, show the tool tip, neck and holder at the angle where the holder passes closest to the blank. Draw that section through the narrowest part of the opening with the working area behind it, and mark the surface limit plus any adjacent corner you would let us change. A relieved neck or a cutter shaped for undercuts reaches some geometry, but a long projection makes the tool more prone to chatter and pushes you toward smaller tools. A bigger machine does not help when the opening on the part is the limiting dimension.

Tilting moves a holder out of one interference and sometimes into another. The [Autodesk collision avoidance reference](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-REF-3D-STEEP-SHALLOW-COLLISION-AVOIDANCE.htm) describes tilting the tool to manage shaft and holder clearance. The simulation you rely on still has to contain the real tool, stock, holders and clamps. A simulation cannot flag a collision with a clamp missing from the model.

If your feature sits behind a fully enclosing wall, look at another route before the design is frozen. An alternate entry direction, an approved relief, another process or a split component changes the access. A split adds a locating feature, fasteners and an assembly check, so compare the function before choosing it. From a section and the model, we mark which regions are reachable and which still need a design or fixture decision.

| Access question | What the review has to include |
| --- | --- |
| Can the tool enter? | Opening, tilted spindle direction and actual cutter and neck |
| Can it finish the full surface? | Adjacent stock, holder and approach through every required position |
| Can it withdraw and index? | Tool retract path, clamps, part rotation and the next setup |
| Can the surface be inspected? | Probe or other measuring access, datum condition and report area |

## What fits inside the five-axis machine?

The blank and fixture need room through every rotation, even before the first roughing pass removes stock. That clearance sets your 5 axis machining part size limits. At one angle the spindle has plenty of headroom. At another tilt, one corner of an oversized fixture takes that space away. Table size and maximum load, usable tilt, tool length, support and probe access all go into the proposed configuration, which is why comparing XYZ travel alone misleads you.

Send the outer dimensions of the blank along with the finished model. A casting, forging or oversize block carries bosses and stock that disappear later, and the rough shape can collide in a move the finished model would survive. Our review covers that first condition and the last one, when thin areas and less supporting material are left on the part.

Your fixture layout should show where the parts sit and which rotations are used. A heavy blank set off the table center changes what the setup demands, so the shop needs you to give its weight and, where relevant, the fixture weight and its position relative to the rotary axes. The machine rating for that exact configuration decides whether the setup is approved. Our [workshop multi-face reference](https://www.lzz-cnc.com/machined-parts/machining-examples/five-axis-machining-multi-face-parts/) shows one rotary setup and why all nearby hardware needs room as the part turns.

On your part, the cutting position may clear with the spindle close to a face, yet the move that brings the tool into place can sweep through another part of the fixture. The program needs a safe withdrawal position before every rotary move or tool change, and a setup review checks those transitions as well as the cutting paths. On a tight fixture, that 5 axis machining fixture clearance check decides whether both sides of your part stay in one clamping.

Send the blank, fixture and tool envelope together so we can check the space left at the largest rotation angle. In return you should get a marked-up view of tool and spindle clearance at the hardest angle, or a written list of features that need a different setup. For a tall workpiece, for example, we can compare a low-profile fixture with two setups on a trunnion and quote the arrangement that fits.

## Why a thin section needs support after roughing

A thin section changes as stock is removed. The material that stiffened it at the start is gone by the finish pass, so on a narrow vane or a tall wall the cutting force moves the surface during the cut. A clamp also pushes it away from its relaxed shape. Both change the local size and how the next operation locates your part.

For 5 axis machining thin sections, we usually leave extra stock in a protected area until late, fixture on the stronger portion of the block, or remove material in stages. Which one fits depends on your blank, geometry and surface. You help most by showing where a stock tab is allowed, which surfaces can take fixture contact and which stay visible after assembly. If a tab is cut away at the end, its removal and the accepted edge go into the plan.

If your part has thin blades with opposed faces, you face a second decision. Finish one side while the other is still thick and the shape moves when the second side is cut. To limit 5 axis machining wall distortion, we work in several stages to keep support around the working profile. The final check should use the free or supported condition the drawing requires, not whatever state was convenient during cutting, and your drawing should name that condition. That counts most when the part seats against other components and changes shape under their load.

Our [display housing study](https://www.lzz-cnc.com/machined-parts/machining-examples/29-inch-display-housing-cnc-machining/) shows broad support under a panel machined from above. A curved thin wall has a different load and tool direction, but the same questions apply. Which regions carry the part as stock comes off, and what will the inspector see once it leaves those supports? Where the answer is uncertain, your design review should call for a measured trial or an approved change before the batch.

## How to specify finish on a curved face

On a curved face, a 5 axis machining surface finish callout should specify both overall profile and surface texture. An impeller passage or contoured guide can sit inside its profile and still have ridges across the working direction, and an evenly polished part can drift outside its contour. Your drawing should mark the working area and the shape, roughness and lay it needs.

The step between adjacent ball-end paths leaves a small cusp. Local curvature, tool orientation and contact point change the real result, and workholding and vibration change what the instrument sees. A predicted 5 axis machining scallop height helps you plan where to refine passes, while your finished report needs the measured property at the locations the drawing names.

**Example:** For an ideal ball end on a flat patch, cusp height is h = R − √[R² − (s/2)²], where R is the ball radius and s is the stepover. With R = 5 mm and s = 1 mm, h is about 0.0251 mm. At a 0.5 mm step, h is about 0.0063 mm. These are geometric figures for a flat patch. They do not predict Ra or prove the finish on a curved part. Halving the step doubles the passes over that area, so weigh the machine time against the texture your working surface needs.

Where you measure changes what you can specify. A broad external surface takes a roughness trace in the direction agreed on the drawing. A tight internal passage needs another instrument, a surface replica where approved, or a different accessible check. The [ASME B46.1 surface texture guide](https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1) separates roughness from waviness and lay, and a machined working face often needs more than one of them controlled.

Any treatment you add later changes the surface again. Blending or polishing removes material from a profile, and a coating changes the finished contact level. We review the drawing against the condition in which you accept shape and texture, so machine time spent on a smooth toolpath is not wasted on a surface that gets changed later without an agreed limit.

Profiles joined across two cutter orientations deserve a close look when the join falls on a working surface. A smooth pattern in one region can end in a step or in cutter marks running another way. Mark on the drawing where a blend is allowed and which profile applies across it, and your report then measures the join itself, not only the easy areas on either side. On a contact band, that decides whether the measured areas represent the part in use.

## Which alloy and condition go on the order?

List the full grade, product form and delivered condition. A high-strength aluminum block, Ti-6Al-4V and nickel alloy 718 cut very differently and need different stock, tooling and sequence. Specify the alloy your design calls for before you ask a machinist to suggest a route or an alternative.

For titanium 5 axis machining, the variant comes first. [TIMET's Ti-6Al-4V data sheet](https://www.timet.com/documents/datasheets/alpha-and-beta-alloys/timetal-6-4.pdf) lists standard 6-4 alongside the ELI variant (ASTM Grade 23) for fracture-critical parts, shows annealed bar bought to ASTM B348 or ASTM F136 with different minimum strengths, and notes the alloy is hardenable only in sections up to 1.0 inch thick. For Inconel 5 axis machining, the [Special Metals alloy 718 bulletin](https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf) says 718 that will be machined is typically bought mill annealed or stress relieved. Annealed stock machines more easily with longer tool life, while age-hardened stock gives a slightly better finish. Datasheets explain the material states, but your product specification and the lot certificate tell us which stock the order needs.

Heat treatment before 5 axis machining or after it is a sequence decision that changes finished size. One standard treatment in the bulletin starts with a solution anneal at 1700-1850°F followed by aging at 1325°F for 8 hours and a furnace cool to 1150°F, for a total aging time of 18 hours, so a part finished before aging goes through that cycle at final size. If treatment distorts the shape, your drawing can reserve stock on the final working areas for a finish pass afterward. For a particular finished hardness or treatment result, specify who supplies the report and which inspection follows it. A promise of material availability or tool suitability holds only for the offered stock, geometry and operation.

We review complex parts against the full order condition. For a titanium or nickel alloy part, send us the grade and procurement specification, blank, hardness or treatment requirements, profile areas and application. Through our [drawing review](https://www.lzz-cnc.com/quote/) we check stock availability and tool and inspection access for that configuration, and the quote is where we confirm any material or special testing we can take on.

## Frequently Asked Questions

### Do angled holes always need simultaneous five-axis motion?

No. Fixed angled holes are normally cut with indexed 3+2 machining, one locked orientation per hole, as long as the tool and holder have room to enter and leave and the fixture clears at that position. Simultaneous motion is for surfaces where the cutter direction must change during the cut, such as blades and curved passages. Start from the directions your actual features need and use the simplest motion that reaches them.

### Can tool tilting make any undercut reachable?

No. A tilted tool reaches an undercut only if the cutting edge, neck, holder and spindle can travel through the full approach, cut and exit. Tilting can move the holder clear of one area while the tool still needs a way into the opening and room around the entire cut, with the fixture and stock in the model. If the geometry blocks the path, review a relief, another orientation or a different process against the function.

### How do I ask the supplier to support a thin five-axis part?

Specify the minimum wall thickness, the surfaces that may take fixture or tab contact and the condition in which the part is inspected. The shop then plans how the blank is supported before and after heavy stock removal. The finished profile check should state whether the part is free or supported. If supported, the supports and limits have to be reproducible at your receiving inspection.

### Can I specify a scallop height instead of a roughness limit?

No. Scallop height is a planned geometric ridge between tool passes, predicted from tool radius, stepover and geometry. A roughness limit describes the delivered texture, measured at an agreed location and direction. Use scallop height to plan the toolpath and a roughness limit to accept the part. Many curved working faces need both, plus the overall profile and any permitted tool mark.

### Is an alloy name enough for a five-axis machining quote?

No. A five-axis quote needs the exact grade, stock form, heat-treatment condition and required certification, because these change tools, support, sequence and final inspection. Ti-6Al-4V and its ELI variant, or 718 bought annealed rather than aged, are machined and checked differently. If a supplier offers an alternative grade or stock condition, have the design owner approve it before that quote becomes the order.

## Sources

- [Autodesk Fusion help: 3+2 machining](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-3-PLUS-2-READ.htm)
- [Protolabs: CNC milling design guidelines](https://www.protolabs.com/services/cnc-machining/cnc-milling/design-guidelines/)
- [LZZ Precision: 5-axis CNC machining](https://www.lzz-cnc.com/capabilities/5-axis-cnc-machining/)
- [Autodesk Fusion help: Steep and shallow collision avoidance](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-REF-3D-STEEP-SHALLOW-COLLISION-AVOIDANCE.htm)
- [LZZ Precision: Five-axis machining of multi-face parts](https://www.lzz-cnc.com/machined-parts/machining-examples/five-axis-machining-multi-face-parts/)
- [LZZ Precision: 29-inch display housing CNC machining](https://www.lzz-cnc.com/machined-parts/machining-examples/29-inch-display-housing-cnc-machining/)
- [ASME: B46.1-2019 surface texture poster](https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1)
- [TIMET: TIMETAL 6-4 datasheet](https://www.timet.com/documents/datasheets/alpha-and-beta-alloys/timetal-6-4.pdf)
- [Special Metals: INCONEL alloy 718 technical bulletin](https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf)
- [LZZ Precision: Request a quote](https://www.lzz-cnc.com/quote/)
