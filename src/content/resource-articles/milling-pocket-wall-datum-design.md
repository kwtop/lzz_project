---
sourceId: "G02-A2"
category: "technical-guides"
slug: "milling-pocket-wall-datum-design"
title: "How to size inside corners and thin walls for CNC milling"
seoTitle: "CNC Milling Pocket Design: Corner Radius, Walls and Fits"
description: "Size CNC milled pocket radii around cutter reach. Review thin-wall support, 3- versus 4-axis access, surface roughness and bore position after finishing."
published: "2026-12-05"
image: {"id":"g02-a2-cover","src":"/media/evidence/milling-enclosure-operation-1200.webp","srcset":"/media/evidence/milling-enclosure-operation-480.webp 480w, /media/evidence/milling-enclosure-operation-800.webp 800w, /media/evidence/milling-enclosure-operation-1200.webp 1200w","width":1200,"height":900,"alt":"CNC spindle over a recessed metal workpiece held in a row of vises","caption":"An LZZ workshop photo showing cutter access and workholding for recessed parts. The example dimensions below are hypothetical.","origin":"original-photo"}
sources: ["https://help.autodesk.com/cloudhelp/2025/ENU/FCAM/files/GUID-ABFCCC70-ECC1-4433-B73C-BBC2E52C0138.htm","https://videos.sandvik.coromant.com/tips-film-long-overhang","https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1"]
---

The smallest inside corner on a pocket drawing can set the tool for the hardest cut. If a square insert fits inside the pocket, draw it in position first. Keep the tight radius where the insert needs clearance and give the cutter more room at the other corners. Then review the full depth, what supports the wall and which faces locate the part at inspection.

## Size the vertical corner at full pocket depth

A round end mill leaves a radius where two vertical walls meet. An inside radius of 3 mm puts a 6 mm geometric limit on the cutter diameter that can finish that corner. In a 36 mm-deep pocket, reaching the floor already takes six cutter diameters of reach at that limit. The tool also needs clearance for its neck and holder, plus room to clear chips. A cutter with exactly the same radius as the corner can have more engagement as it turns, so the finishing tool may need to be smaller.

If the insert clears a 5 mm radius, the geometric limit rises to 10 mm. At the same depth, the minimum reach in this example drops from six to 3.6 cutter diameters at the respective diameter limits. That makes a stiffer tool possible if the holder clears. Tool reach, material and setup still govern the cut. Give the floor-to-wall fillet its own callout and show a local corner relief only where the mating part can tolerate it. [Sandvik Coromant on milling with long tool overhang](https://videos.sandvik.coromant.com/tips-film-long-overhang)

## Specify the wall where it is least supported

A short rib tied into a thick floor can be easier to machine than a long rim of the same thickness. The usable minimum wall thickness depends on the unsupported height and span, stock, tool access and the shape the wall has to hold after machining. Where clearance allows, a thicker section or a rib can steady the wall. Where the finished wall has to stay thin, the shop may leave supporting stock until late in the operation.

Show which faces may touch a fixture and how the finished part is measured. A sealing edge might look flat in the vise and bow when released. If the assembly is meant to hold the edge flat, define the support and fastening condition for that check. The design of a broad recessed panel makes the support question especially visible. [LZZ display housing machining example](/machined-parts/machining-examples/29-inch-display-housing-cnc-machining/)

## When a fourth axis helps

With a 3-axis mill, a row of holes and an open pocket facing the spindle can share one setup. A side hole may justify turning the block over or using a fourth axis to index it to a fixed angle. If a groove follows a cylindrical surface and the rotary axis has to move while cutting, specify the required geometry and discuss continuous rotary machining. At every angle, the toolholder and probe still need clearance. A feature hidden by the clamp needs another way in. [Autodesk on fourth-axis positioning](https://help.autodesk.com/cloudhelp/2025/ENU/FCAM/files/GUID-ABFCCC70-ECC1-4433-B73C-BBC2E52C0138.htm) · [CNC milling and turning selection](/resources/technical-guides/cnc-process-selection/)

## Put the bore and the finish on the same drawing

A locating bore needs a diameter limit for the fit and a position tolerance for its axis relative to the assembly datums. Start from the seating face and the side, pin or other feature that actually locates the block. If a second setup adds holes from another direction, carry those references into the setup and the final inspection. [Drawing critical features for CNC parts](/resources/technical-guides/critical-features-cnc-drawing/)

Give a gasket land its own flatness, texture and defect limits where those affect sealing. Roughness, waviness and lay describe different aspects of surface texture. The drawing can state the measurement direction and location and describe how to assess a scratch that crosses the sealing band. If the bore is anodized or plated, say which limits apply after treatment and where the surface must stay bare. A section through the deepest pocket, the mating outline and those final limits gives the shop enough detail to review access before the drawing is released. [ASME B46.1 surface texture guide](https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1) · [Aluminum masking details](/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/) · [LZZ CNC milling](/capabilities/cnc-milling-service/)
