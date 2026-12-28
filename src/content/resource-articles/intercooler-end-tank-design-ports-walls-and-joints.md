---
sourceId: "G28-A2"
category: "technical-guides"
slug: "intercooler-end-tank-design-ports-walls-and-joints"
title: "Intercooler end tank design for ports, walls and joints"
seoTitle: "Intercooler End Tank Design: Ports, Walls and Weld Access"
description: "A port 140 mm from its pivot shifts about 2.4 mm with a 1° rotation. Compare billet and fabricated tanks, wall thickness and clearance for welding."
published: "2026-12-03"
image: {"src": "/media/product-photography-20261018/p12-1440.webp", "width": 1440, "height": 1080, "srcset": "/media/product-photography-20261018/p12-320.webp 320w, /media/product-photography-20261018/p12-480.webp 480w, /media/product-photography-20261018/p12-800.webp 800w, /media/product-photography-20261018/p12-1120.webp 1120w, /media/product-photography-20261018/p12-1440.webp 1440w", "alt": "Intercooler end tank meeting the edge of the finned core", "origin": "image-reference", "id": "g28-a2-cover", "caption": "The tank has to seat against the edge of the core. Give the shop the dimensions of that joint before it machines the tank."}
sources: ["https://www.garrettmotion.com/racing-and-performance/choosing-a-turbocharger/turbo-system-optimization/", "https://www.aluminum.org/sites/default/files/2021-09/DesigningAluminumStructuresFAQs20201012_0.pdf#page=3"]
---

## Quick Answer

Use the actual intercooler core and the installed charge pipes to orient the end tank ports. Show where the clamp or release tool goes in the assembly layout. Where you can reach the chamber and hold its walls, price a billet tank first for a prototype. If a return or undercut hides a critical surface, compare a fabricated tank that leaves it open for cutting and inspection before closure. Specify the alloy and condition for each part; the tank grade does not identify the core or establish a joining method. Once the cooler is joined, recheck the ports and mounts from the core references before treating the assembly as ready for fit or functional testing.

## Which inlet and outlet connections fit the plumbing?

If your cooler is going into an existing installation, match the hose, flange, or quick connector already on the charge pipe, provided it meets your design's sealing, retention, and service requirements. On a new layout you have more freedom, but the hardware still needs to be selected before you finish the port drawing. When you compare intercooler inlet outlet connection types, a nominal tube size isn't enough. For an intercooler port diameter specification, the passage inside diameter sets the opening for flow, while the outside diameter or the connection's specified sealing dimension determines which hardware fits.

The hose and clamp need to be drawn together. The hose needs a straight land of the correct length, the clamp needs space to seat and tighten, and the section needs to show where the hose stops. A bolted flange instead needs a gasket seat and room to insert and turn the fasteners. With a proprietary connector the manufacturer's dimensions set the engagement, seal and retaining features; a similar outside diameter does not make another connector interchangeable. If your clamp lands against a body panel, a cooler that fits on paper will still have to come back out.

Clamp and tool access also affect intercooler end tank port orientation. A socket has to clear the pipe on the way in, not just fit once it's on the fastener. A quick connector behind a panel needs clearance in the direction it releases. We need the assembled pipe and fitting geometry, including how it comes apart, if those clearances are part of the fit check. Your machining drawing should distinguish the connection surfaces finished on the loose tank from those inspected after the tank is joined.

When both ends of a pipe are held, movement or heat can put a load through the port neck and into its joint or bracket. If you're choosing between a rigid flange and a more compliant connection, your designer needs the pipe's mass, restraints, temperatures and expected movement. Diameter alone won't settle that choice. The finished connection is checked with the installed hardware, while the loose-tank inspection covers dimensions such as port size, straight land and sealing surfaces that an inspector can reach at that stage.

## Clock the ports and locate the mounts from the core

We'd start with a repeatable core face and edge to locate the tank, then use a locating feature that fixes rotation and relates the core to the vehicle mounts. A different datum makes sense if the cooler is located by a mounting feature the core doesn't establish reliably. To define intercooler end tank port orientation, your drawing needs a signed angle, the direction of view, and the locations of the axis and pipe end from the same references. Our [intercooler prototype and mount reference](https://www.lzz-cnc.com/machined-parts/gallery/custom-automotive-performance-parts-manufacturer-and-aluminum-intercooler-prototype-supplier/) shows the port and mounting dimensions as a pair of checks after joining.

**Example:** If the port end is 140 mm from the rotation point along its nominal axis, a 1.0° turn in the plane of the layout moves that end laterally by 140 mm × sin(1.0°), about 2.4 mm. That's a fit calculation. It doesn't include position or length tolerances, pipe stiffness or mount constraints, and it is not a pressure-drop result. Compare the shift with the room the installed hose and bracket have, not just the radius on the drawing.

<figure class="fit-example"><img src="/media/drawing-notes/port-clock.svg" width="720" height="292" loading="lazy" decoding="async" alt="A port axis rotates about a fixed point. The outlet shifts sideways at the end of the 140 mm reach."><figcaption>A rotation of 1° over 140 mm moves the port end about 2.4 mm sideways. The angle is enlarged for clarity.</figcaption></figure>

Brackets, fasteners and isolators determine where the cooler settles in service. Your model needs the intercooler mounting interface dimensions: pad heights, hole locations, installation direction and clearances during the allowed motion. [Garrett Motion's charge air cooler design notes](https://www.garrettmotion.com/racing-and-performance/choosing-a-turbocharger/turbo-system-optimization/) describe rubber isolation in air-to-air installations to accommodate vibration and thermal expansion. If your design uses it, the inspector needs the installed support condition so the port isn't signed off in a rigid fixture that places it somewhere else.

We can use a trial fixture if it reproduces your specified hard points and leaves access to the face and end of the port. Its drawing needs to say what it represents and where an on-vehicle clearance check still applies. For a port that is finish machined after joining, the final inspection report should give the reading after that operation, with the mount condition identified. The angle before finish helps diagnose a shift; it's the final reading that shows where the pipe will sit.

When [ordering end tanks for an existing intercooler core](/resources/ordering/order-custom-intercooler-end-tanks-for-an-existing-core/), dimension both ports from the same mounting points used on the vehicle. Include the space needed to tighten each clamp.

## Which alloy and temper go on the parts list?

For intercooler component alloy selection, specify the actual alloy, condition or temper and stock form for each tank, neck and bracket, and use your core manufacturer's specification for the purchased core. Our [aluminum CNC machining and material overview](https://www.lzz-cnc.com/capabilities/aluminum-cnc-parts/) discusses 6061 for machined components and 3003 as an option for intercooler parts. Neither is a default for the whole cooler. If your drawing calls for 6061 intercooler end tanks, you still need to know what they join to, and what properties the joint and the parts around it must have afterward.

That last distinction is important for a welded tank. Heat can change the dimensions and the properties of the region next to the weld; the [Aluminum Association guidance on welded aluminum properties](https://www.aluminum.org/sites/default/files/2021-09/DesigningAluminumStructuresFAQs20201012_0.pdf#page=3) distinguishes weld-affected strength from unwelded stock strength. It is structural design guidance, not a rating for an intercooler. Your designer and joining specialist need the actual combination, including any filler specified, the method and the service loads and temperatures before accepting it. A stock certificate won't qualify the joint for you.

Your intercooler end tank joint interface detail should show what condition the mating surfaces need before assembly. An anodized, painted or powder-coated tank may need clean, untreated faces at the joint and protected areas on the core. We need to see the boundaries on the drawing as well as any faces the shop is to finish or measure after joining. A finish chosen for appearance doesn't get to change a seal dimension or cover a mounting reference.

If a supplier proposes another stock form, temper or core, keep the specified material in the quote and label the substitute for review. The designer will look at what changes in the joint, structural behavior and finished fit; you should get the proposed material paperwork and any revised joining sequence. Material identification should follow the parts into the test report. If that changed part goes into a reorder, the report from the first build only covers the combination that was tested.

## Draw the minimum walls and the inside flow path

Your tank section should show the intercooler end tank internal geometry along the whole path from the port to the core, including the intended blends and transitions. A wall limit is particularly important at a port neck, boss, deep corner, or joining rim where the cut might leave less material than the model suggests at first glance. Your designer sets each billet end tank wall thickness minimum from the specific pressure and local loads, then reviews whether we can hold and check it. We need a section through the thin area, not just a wall note on the side view.

The shape you can machine isn't automatically the shape that feeds the rows evenly. In its [discussion of manifold shape](https://www.garrettmotion.com/racing-and-performance/choosing-a-turbocharger/turbo-system-optimization/), Garrett Motion contrasts side entry with an over-the-top layout that can starve the upper tubes. A side inlet is worth laying out first where the vehicle has space for it. If packaging forces an offset or an angled inlet, the flow distribution and pressure drop need to be checked for that geometry at the intended conditions. A smooth-looking model supplies neither result.

You only need to call out intercooler end tank surface finish where it does a job. If your design needs a finish at a transition or sealing edge, the drawing should say where and how the inspector checks it. A hole into the chamber can leave a burr at the exit that won't be visible after closure. The assembly team needs the joint surface and hidden features checked and cleaned before access is lost. Brushing or polishing the outside is a different operation; it must leave the size and condition of the functional faces intact.

Before quoting a deep chamber, we check the stock envelope, intercooler end tank tool access for the cutter and holder, and how to support the work. A cutter that fits through the opening might not reach behind a return, and access for an inspection gauge is a separate question. If we need a larger radius or a change of boundary, your designer needs to see the change in the assembled section before release. If no inspection method reaches a required wall under the proposed route, resolve that before cutting a tank you can't accept.

## Check the assembled interfaces after joining

To check intercooler dimensions after joining, the default is to take the cooler out of its joining fixture unless your drawing specifies a restrained reading. A clamp can hold a seam shut and the ports in place during joining; release it and you see what moved. If the vehicle mounts constrain the unit in service, add the installed-state check in those mounts or a fixture that represents them. Your report needs to name both the support condition and the references used.

At dry fit, the inspector should identify the core and tank, check the joint faces, and take baseline readings for the ports and mounts that might move. After joining, the same references let you compare the outlet location and clocking, pad heights, hole positions, seal faces and core shape. If a bracket is pulled toward the seam, the change might show up well away from the joint at the end of the attached pipe. Dimensions that depend on final machining or treatment are accepted after that operation, not while the unit is still in the joining fixture.

| Inspection stage | What to check or record |
| --- | --- |
| Open parts | Actual materials, joint faces, critical walls and internal finish, edges and cleanliness |
| Dry fit | Core ID, gaps, orientation, datum setup and port and mount readings before closure |
| Joined and finished | Core shape, joint condition, seal faces, final port position and mount geometry in the drawing's specified support condition |
| Leak or pressure test, if required | Assembly ID, connected or capped ports, method, conditions and acceptance limits |
| Flow or cooling test, if required | Instrument locations, operating conditions, readings and comparison setup |

The joint needs the inspection your designer calls for, whether visual, dimensional, nondestructive or a combination. A leak or pressure result covers the tested assembly as configured, including the openings isolated or capped for that test. It does not establish how much air reaches each row or how much heat the cooler rejects. Those need the separate operating conditions and measurements stated in the plan.

Fin damage or debris can turn an accepted build into a bad arrival. Your assembly and packing instructions should show permitted supports and how to protect the openings and core faces. If the shop corrects a bracket or finishes a port after the first reading, the inspector needs to repeat the affected checks and tie them to the same unit. When the cooler arrives, you should be able to distinguish that documented change from something bent in the crate.

## Should you buy a billet or fabricated tank?

In the billet vs fabricated intercooler end tanks decision, billet is the first route we'd quote for a prototype with a chamber the cutter and gauge can reach. The tank's walls, ports and working faces are cut from a solid blank, so there's no added shell seam inside that individual part. The tank must still join the core. Long tool reach, a thick blank and several setups can make the billet route expensive, particularly if the walls need support as you remove stock. We confirm the holder path, cutter length and measuring access before you lock the inner shape.

Fabrication earns a quote when it opens up a wall or return that's difficult to cut or check in a single piece, or when stock and quantity favor a shell made from parts. The inside surfaces can then be checked before closure, but each added seam adds a fit-up and joining decision. Its material and condition, method and any required standard, and final checks go on the drawing. Your cost comparison should include joining fixtures, subsequent machining and joint inspection, not just metal and cutting time.

You can compare the two routes against the same installed interfaces: where the ports end up, whether the pads reach the mounts, and what needs to be finished or checked after joining. A change from billet to fabrication after a pilot is a design change. The new seams and parts can shift dimensions and change which joining and functional evidence applies, even if the finished drawing shows the same outside envelope. The revised parts list and drawings need to identify the fabricated version before a repeat order goes out.

For a design review, send us the core and pipe geometry, the port and mount references, and the sections where the smallest walls or hardest-to-reach features sit. If you're comparing routes, let us know which features must stay fixed and which changes your engineer is willing to consider. We can discuss the machining route without treating the quote as an approval of the joining process or a test result.

## Frequently Asked Questions

### How do I specify the size of an intercooler inlet or outlet?

Use the dimensions of the hose, tube, flange or connector you're fitting, not its nominal size alone. Show the opening needed for flow, the diameter at the seal or clamp, where the connector stops, and what keeps it in place. The assembly drawing should show the space for the clamp or tool, and inspection should check the finished port against the actual hardware.

### Should the tank port be clocked from the bracket or the core?

Use the core as the default if it locates the tank repeatably, with the installed bracket or mount shown from the same references. If the bracket locates the cooler, the datum scheme should reflect that instead. The drawing needs an angle direction and view, and the fit trial needs to check the actual pipe and tool clearance after joining.

### Can the whole intercooler be specified as 6061?

No, not as a blanket callout. A 6061 tank doesn't tell you what the purchased core, necks or brackets are made of. Each part gets its own alloy and condition, and the designer checks the combination against the chosen joining method and service conditions. A document for the starting stock alone doesn't cover the properties of material next to a weld.

### What should be inspected after a tank is joined to its core?

Start with the core shape, port locations, mounting pads and holes from the specified assembly datums. The inspector also checks joint condition, finished sealing faces and cleanliness as the drawing calls for. Where the job includes a leak, pressure, flow or cooling test, report those results for the identified assembly under the test's own conditions, alongside the dimensional readings.

### When is a fabricated tank more practical than machining from billet?

Fabrication is the better candidate when a cutter or gauge can't reach an essential feature from the solid, or when material use and order size favor separate pieces. Easier access before closure comes at the cost of more seams, fixtures and joint inspections. Compare the finished cooler in both quotes, including the cost to bring the ports and mounts into tolerance after joining.

## Sources

- [LZZ Precision · Aluminum intercooler prototypes](https://www.lzz-cnc.com/machined-parts/gallery/custom-automotive-performance-parts-manufacturer-and-aluminum-intercooler-prototype-supplier/)
- [Garrett Motion: Turbo system optimization](https://www.garrettmotion.com/racing-and-performance/choosing-a-turbocharger/turbo-system-optimization/)
- [LZZ CNC: Aluminum CNC parts](https://www.lzz-cnc.com/capabilities/aluminum-cnc-parts/)
- [The Aluminum Association: Designing Aluminum Structures FAQs](https://www.aluminum.org/sites/default/files/2021-09/DesigningAluminumStructuresFAQs20201012_0.pdf#page=3)
