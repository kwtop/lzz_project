---
sourceId: "G02-A2"
category: "technical-guides"
slug: "milling-pocket-wall-datum-design"
title: "Design CNC milled pockets, thin walls and locating bores"
seoTitle: "CNC Pocket Milling: Corner Radius, Wall Thickness and Fits"
description: "A 3 mm inside radius limits the end mill to 6 mm. See how pocket depth, thin walls and 3- or 4-axis access affect surface finish and bore position."
published: "2026-12-05"
image: {"id":"g02-a2-cover","src":"/media/evidence/milling-enclosure-operation-1200.webp","srcset":"/media/evidence/milling-enclosure-operation-480.webp 480w, /media/evidence/milling-enclosure-operation-800.webp 800w, /media/evidence/milling-enclosure-operation-1200.webp 1200w","width":1200,"height":900,"alt":"CNC spindle over a recessed metal workpiece held in a row of vises","caption":"An LZZ workshop photo showing cutter access and workholding for recessed parts. The example dimensions below are hypothetical.","origin":"original-photo"}
sources: ["https://help.autodesk.com/cloudhelp/2025/ENU/FCAM/files/GUID-ABFCCC70-ECC1-4433-B73C-BBC2E52C0138.htm","https://videos.sandvik.coromant.com/tips-film-long-overhang","https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1"]
---

## Quick Answer

Start with the inside corner radius when designing a pocket for CNC milling. A 3 mm radius in a vertical corner limits the end mill to 6 mm in diameter. The cutter still needs to reach the full pocket depth with the holder clear of the walls. Where the mating part allows it, open the radius so a stiffer cutter fits. Support thin walls during cutting and inspect them in an agreed state after the clamps come off. Pick datums from the faces and holes that locate the part in your equipment before setting tolerances. Roughness, visible tool marks and fitted sizes after coating each need their own acceptance check.

## 3 axis vs 4 axis CNC milling, or turning?

Default to a 3-axis mill when every feature opens toward the top, move to an indexed fourth axis when several faces sit at set angles around one line, and turn the part when its main fits are round diameters on one axis. A 3-axis mill moves the tool along three straight axes, so one orientation covers a part whose pockets and holes all face up. An end face or a cross bore means turning the part over in a new fixture or positioning it on a rotary axis.

In indexed CNC milling, the machine rotates the part to a fixed angle, locks it and cuts. Continuous rotary cutting moves the rotary axis during the cut, which is a different toolpath with its own clearance questions. The difference shows when an old quote says "4-axis" and a groove has to follow a cylindrical surface, so find out which of the two the shop means for that cut. The [Autodesk introduction to 4-axis machining](https://help.autodesk.com/cloudhelp/2025/ENU/FCAM/files/GUID-ABFCCC70-ECC1-4433-B73C-BBC2E52C0138.htm) explains the rotary axis and the difference between fixed positioning and cutting with rotary motion.

A fourth axis pays for itself when the holder reaches every face it presents. The clamp still hides one face, so a rotary setup seldom removes every second operation. Not every part needs five-axis work either: our [CNC milling service](https://www.lzz-cnc.com/capabilities/cnc-milling-service/) routes parts through a three-axis setup, several setups or indexed positioning, chosen by feature direction, contour and fixture clearance. We price extra operations against your quantity, the locating surfaces available and the checks you order.

If your part is a shaft or bush, it starts on the lathe, because its main fit comes from round diameters, steps and a bore on one axis. A rectangular block with an off-center circular recess is a milled part even though the recess is round. If you have two locating faces and a side hole, the mill is the direct route. We compare those cases in our [milling and turning guide](https://www.lzz-cnc.com/resources/technical-guides/cnc-process-selection/).

If your part needs both machines, the CNC milling vs turning question has two answers. A cylindrical pilot is turned, then flats and mounting holes are milled, and the drawing has to say whether those features relate to the pilot, a face or a key. If the operator must recover the angular origin in a new holder, give them a physical reference such as a flat or a pin hole. Specifying the relationship you need controls the result better than telling suppliers how many machines to use.

## What CNC milling internal corner radius can a deep pocket have?

At the bottom of a blind pocket, the cutter, its neck and the holder all need clearance. The corner radius sets the largest cutter that can form the vertical corners, and the CNC milling pocket depth sets how far that cutter has to reach. If you draw a sharper inside corner, you get a smaller cutter, a separate detail cut or a relief where assembly allows one. A pocket that looks open on the drawing is still hard to cut where its depth, width or neighboring walls block the holder.

**Example:** A pocket is 36 mm deep with an internal radius of 3 mm at the four vertical corners. A cutter larger than 6 mm in diameter cannot form those corners by side milling, so 6 mm is the geometric upper limit. At 36 mm depth, that tool works at a reach of six times its diameter and still needs flute or neck length, holder clearance and room to clear chips. A cutter that exactly matches the radius wraps more of its edge around the corner, so the shop will normally pick a smaller one. Open the corner to 5 mm and the machinist can consider cutters up to 10 mm in diameter, a much stiffer tool at 36 mm, with clearance and engagement still to check. You approve that radius against the part that fits inside.

<figure class="fit-example"><img src="/media/drawing-notes/milling-radius.svg" width="720" height="292" loading="lazy" decoding="async" alt="Plan view of a 6 mm cutter tangent to an R3 corner and section through a 36 mm pocket."><figcaption>For the R3 corner, Ø6 mm is the geometric limit. A 36 mm pocket calls for at least six cutter diameters of reach. The holder also needs clearance.</figcaption></figure>

A cutter that reaches the floor still has to carry chips out. In a deep blind cavity, recut chips mark the face and shorten tool life. A wider entry, room at the bottom or an open path for chip clearing changes what is practical. The [Sandvik Coromant guidance on long-reach milling](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/566395ec-d74f-4b6c-a966-3f812baf7072/c-1040-166.pdf#page=6) describes purpose-built long-reach tools and how the fixture and machine affect stability. The right cutting parameters still come from the actual tool, material and machine.

A section view does more than a note saying "fillet all internal corners." It shows which radius sits between vertical walls and which sits where the floor meets a wall. A flat-ended insert, a locating tab or a seal sets a different limit at each junction. Draw the mating item in the pocket and allow a larger corner radius wherever it cannot touch. If two walls must meet sharply, we review a relief at that one corner instead of cutting the whole pocket with the smallest tool.

A quote built from the model alone can assume a cavity is cut from one direction when the holder neck cannot clear the opening. We go through a section and the drawing notes with you before production, while you can still open the pocket or choose another orientation. Caught at drawing review, the problem costs an email. Caught after the stock is cut, it costs a new blank.

For a [custom CNC milling quote](/resources/ordering/custom-cnc-milling-order/), distinguish a radius the mating part needs from one the designer can enlarge. That gives the shop room to propose a stiffer tool without changing the fit.

## What sets the minimum useful wall thickness?

There is no single CNC milling minimum wall thickness that suits every part. It depends on the unsupported span, the stock left around the wall, the tool load and how you plan to measure the part. A short wall tied to a thick base behaves nothing like a tall free wall of the same thickness. Material, overhang, the order of stock removal and where the clamps touch all change deflection, and the wall still has to meet its requirement in the state your assembly uses.

If you design a broad enclosure, its floor needs support so it does not flex as the cutter crosses it. Our [29-inch display housing study](https://www.lzz-cnc.com/machined-parts/machining-examples/29-inch-display-housing-cnc-machining/) shows a broad panel supported across the machine table; 29 inches is the display size, not a machine capacity. Your own review should show the same three things: where the panel is supported, what stays reachable and where a visible surface cannot be clamped.

Thin areas often need support that is removed later. Your drawing can allow sacrificial stock on the outside so an early pocket has material around it, and the machinist roughs both sides in stages or leaves a web until the last pass. You decide which walls may be thicker, which must keep a fixed clearance and where small support ribs are acceptable.

You often see CNC milled part distortion only after release. A wall checks fine in the vise and moves when the clamps come off, which hurts when a thin lid has to sit on a seal or a flexible web carries a small bearing plate. Your inspection plan names the state: free, on stated support points or under a controlled assembly restraint. If your engineer needs installed behavior, add a fit or force check with a defined method, because a reading taken in the vise says little about a free-standing sealing edge.

Most thin-wall problems are solved at the drawing review. Give the finished wall height and minimum thickness at the real location, plus any face we may support on and any noncritical region where extra material is allowed. We then price the geometry on that basis before you commit to stock.

## How should you specify a milled surface?

Specify each surface by its job. A compressed gasket land needs texture and flatness controls. A sliding surface needs a texture and lay chosen against the direction of movement. A cosmetic face needs an approved sample or marked areas where small patterns are allowed. If you print one finish number on all three, you leave the important questions open.

Roughness is only one of the three characteristics the [ASME B46.1 surface texture guide](https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1) separates: roughness, waviness and lay. Visible CNC milling tool marks feed the roughness result, but a bowed face, a witness step between passes or the direction of the pattern each affect the part on their own. Where one of them counts for your part, call out the measurement and direction on the drawing.

Your face can pass its CNC milled surface roughness limit and still fail because a scratch crosses the sealing path. That requirement goes on the drawing, an approved sample or a written appearance criterion. For a visible face, pair the nominal finish with the viewing condition and the protected area, and the supplier can price handling and finishing around the surfaces you will see in service.

Your roughness callout also needs a place the instrument can reach. The floor of a narrow cavity, a short land or a recessed corner may not take the same stylus setup as a large face. Agree where the reading is taken, the method, direction and evaluation settings, and how the result is reported. Where contact measurement is impractical, settle the alternative with us before the drawing is issued, not at the first-article review.

Our [drawing guide](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/) keeps surface texture apart from the size and location controls on the working feature. Tell the machinist why a finish matters and the quote carries the right operation and the right test. It also prevents a cosmetic rework that polishes material off a fitted zone.

## Which features should act as milling datums?

For CNC milling datum selection, start from how the part sits in your equipment. The flat mounting face is normally the primary datum, because it seats the part. A locating hole, a machined side or a pin feature then orients the remaining axes, depending on how the assembly constrains the part and on the drawing standard. An exterior edge that is easy to pick up is worthless as a datum if that edge floats in your assembly.

On your housing, the datum pattern decides how a bore sits relative to its mating bracket. The bore dimension defines the fit over the working length, and a CNC milling bore position tolerance says where its axis belongs relative to the chosen references. A nearby mounting hole has its own size range and location limit. Caliper distances from whichever side is easiest miss exactly the shift you meant to control.

When your part has features on several faces, the datums have to survive machining and inspection. A primary face made in the first setup becomes the seat in the next fixture, and a pin bore or edge carries the orientation when the part is turned. If a later operation cuts away a locating feature, the route needs another way to hold the references. A 5-axis route needs the same detail, because the finished part still goes to an inspection bench.

| Assembly feature | Detail to show on the drawing | Result the report can return |
| --- | --- | --- |
| Seating face | Which surface seats, plus finish and form limits | Measured surface in specified condition |
| Locating bore | Working diameter, usable depth, position and reference | Size and axis location linked to the part revision |
| Mounting pattern | Nominal locations and permitted variation relative to datums | Results for the identified holes, with setup and method |
| Clearance surface | Where interference is forbidden | Check against the specified envelope or mating item |

Our [bolt pattern and datum guide](https://www.lzz-cnc.com/resources/technical-guides/datums-and-hole-position-on-circular-machined-parts/) shows why a correct pattern diameter does not fix every hole's position, and the same logic applies to a rectangular pattern after a turnover. For a family of interchangeable parts, name the reference they all share, so a true position result describes the real assembly.

## Which dimensions change after finishing?

Accept a milled fit in the condition it is used. On anodized aluminum, the coating changes the working size, and a mask edge or build-up at a corner can land on a mating surface. Mark which dimensions apply after finish, which areas are protected and where a transition is allowed. Our [aluminum masking guide](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/) covers those choices for bores, threads and contacts, with an illustration in which a coating assumed to add 8 micrometers per side closes a bore by about 16 micrometers.

The same review applies to the other materials we mill. Among our CNC milling material options, the service page lists 6061 and 7075 aluminum with the temper specified, steel and stainless steel by grade, stock condition and heat treatment, copper and brass, and engineering plastics by grade, filler and stock condition. A treated steel surface may get an extra operation that changes size or texture. A plastic fit moves with temperature, moisture and gauge force, so a thin nylon cavity is not measured like a wide aluminum one. Our [finished interfaces guide](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) lists the paperwork and geometry each material needs.

You don't need to stamp a milled part finish allowance on every drawing: it is a process decision. The machinist and finisher need the final size and range, and their route sets any pre-finish limit that produces it. If a feature must stay bare, define its protected boundary and acceptance condition. If another operation restores a dimension after finishing, decide whether bare metal at that spot is acceptable.

Send a section through the deepest pocket and a sketch of the mating assembly, and we will comment on the tool route and datums for the whole workpiece. Add the finished size and proposed treatment through our [drawing inquiry form](https://www.lzz-cnc.com/quote/), and we will review the practical cut and inspection method before you release the drawing.

## Frequently Asked Questions

### Does a fourth axis always replace a second setup?

No. A fourth axis brings other sides within the spindle's reach while the part stays clamped, but the clamp or support still hides at least one face. An indexed operation also needs holder clearance at every required angle. You want the supplier to show which features stay in one clamping, which need another orientation and how it recovers any reference the drawing requires. A second setup with a clean datum transfer is often the cheaper route.

### Can a deep CNC pocket have a sharp vertical corner?

No. A round cutter always leaves an inside radius, so the smallest CNC milling internal corner radius you can draw equals the radius of the smallest cutter that reaches the depth, and a long thin tool cuts with little stability. Where the mating part has a square edge, choose a larger radius, a relief cut into the corner or another process. Show where the mating item touches before you pick one, because each option changes a different surface and a different price.

### Is there a standard minimum wall thickness for milled parts?

No. The usable minimum depends on the wall's height and span, the material, support during cutting, tool access and the final shape it must hold. Show the thinnest area and the material that supports it on the drawing, and agree whether the wall is checked free or restrained. Have the workshop review your actual part before you rely on a catalog value, which knows nothing about your span or support.

### Is surface roughness the same as a visible tool mark?

No. Surface roughness is a texture measurement made under stated conditions. A visible line can come from cutter lay, waviness, a scratch or a step between passes, and each affects sealing and appearance differently. Where the part needs both, name the measured texture, its direction and the limits for visible marks. An approved viewing sample settles an appearance question faster than another roughness number.

### Should I specify a fitted bore before or after coating?

After, if the part is installed with its coating on. Define a fitted bore in its working state, which normally means a finished fit limit after coating. A masking route keeps the accepted bore bare, with the mask boundary drawn. The process and inspection plans then agree which dimensions are checked before treatment to steer machining, and which certify the parts you receive.

## Sources

- [Autodesk Fusion help: Tool orientation reference](https://help.autodesk.com/cloudhelp/2025/ENU/FCAM/files/GUID-ABFCCC70-ECC1-4433-B73C-BBC2E52C0138.htm)
- [LZZ Precision: CNC milling service](https://www.lzz-cnc.com/capabilities/cnc-milling-service/)
- [LZZ Precision: CNC process selection](https://www.lzz-cnc.com/resources/technical-guides/cnc-process-selection/)
- [Sandvik Coromant: Technical guide (C-1040-166), p. 6](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/566395ec-d74f-4b6c-a966-3f812baf7072/c-1040-166.pdf#page=6)
- [LZZ Precision: 29-inch display housing CNC machining](https://www.lzz-cnc.com/machined-parts/machining-examples/29-inch-display-housing-cnc-machining/)
- [ASME: B46.1-2019 surface texture poster](https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1)
- [LZZ Precision: Critical features on a CNC drawing](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
- [LZZ Precision: Datums and hole position on circular machined parts](https://www.lzz-cnc.com/resources/technical-guides/datums-and-hole-position-on-circular-machined-parts/)
- [LZZ Precision: Which aluminum features need masking before anodizing](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/)
- [LZZ Precision: Material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [LZZ Precision: Request a quote](https://www.lzz-cnc.com/quote/)
