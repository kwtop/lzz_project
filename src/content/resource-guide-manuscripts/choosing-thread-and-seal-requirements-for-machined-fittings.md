# How to specify threads and seals for machined fittings

## What belongs on a fitting drawing?

A fitting can pass a thread check and still leak. In a blind port, for instance, the tip can hit bottom while the gasket is still loose. Draw the joint in section at its installed position. Mark what stops the fitting, where the seal bears and how much full thread overlaps.

For NPT and BSPT fittings, identify the mating port and give each end its own thread designation, gauge requirements and assembly instructions. Keep both ends on the same drawing revision. Specify the finish at inspection and list any required pressure rating and leak test separately. A few turns by hand won’t tell you whether the threads match.

## NPT vs BSPT fittings and how to specify each end

At 1/4 in., an NPT thread has 18 threads per inch and an ISO 7-1 taper thread has 19. At 1/2 in., both have 14. So even a perfect match on a pitch gauge can leave you with two different thread profiles. The [Swagelok identification tables](https://www.swagelok.com/downloads/webcatalogs/EN/MS-13-77.pdf) give useful clues when you have a sample. Use the approved port specification for production inspection.

| Thread family | What distinguishes it | What the drawing still needs |
| --- | --- | --- |
| NPT | Tapered pipe thread with a 60° profile | Full size designation, engagement, gauge limits and sealing method |
| BSPT | 55° profile with a tapered male thread | Exact male and female designations and assembly requirements |
| BSPP | Parallel G thread with a 55° profile | Mating seat and the washer, O-ring or other seal |
| Metric | Diameter, pitch, profile and tolerance class | Port and stud geometry, locating surfaces and seal |

For NPT, [ASME B1.20.1](https://www.asme.org/codes-standards/find-codes-standards/b1201-pipe-threads-general-purpose-inch) covers thread dimensions and gauging. For a port marked BSPT, check the actual pair under [ISO 7-1](https://www.iso.org/standard/20819.html). The [thread symbols](https://www.parker.com/Literature/Brass%20Products/3580-Core-Brass.pdf#page=187) distinguish the tapered male R from its possible mates, the tapered female Rc and the parallel female Rp. Specify which pair the design uses and any sealant and installation method it requires.

BSPP commonly refers to the [G series](https://pneumatics.ie/british-standard-pipe-thread-parallel-bspp-bspf-inner/). Under [ISO 228-1](https://www.iso.org/standard/33777.html), the parallel threads hold the parts together. A pressure-tight connection needs a seal outside the threads. Both G and Rp ports have straight threads, but substituting one for the other can change how the joint seals.

On metric threaded adapters, diameter and pitch tell the machinist which thread to cut. The seal depends on the port and stud geometry. [ISO 6149-1:2022](https://www.iso.org/standard/83385.html) covers metric ports with a truncated housing for an O-ring. On an NPT-to-metric adapter, supply the matching stud definition as well as the port detail. For a proprietary end, send the manufacturer’s approved section.

If all you have is a stamped sample, start with [Swagelok’s guide to identifying connections](https://socal.swagelok.com/en/resources/downloads/guides/swagelok-thread-and-end-connection-identification-guide). Ask the equipment maker to confirm the series and seal. Label sample measurements as reference only. The production drawing should state the units, thread hand, applicable standard and edition, tolerance class where specified, and the mating part number for each end.

### When can you order a catalog fitting?

[Swagelok SS-4-HN-4RT](https://products.swagelok.com/en/c/hex-nipples/p/SS-4-HN-4RT) is a hex nipple in 316 stainless steel. One end has a 1/4 in. male NPT thread and the other a 1/4 in. male ISO tapered thread. If those are your connections, check the catalog dimensions, service limits and wrench clearance before ordering.

Suppose a panel blocks the wrench or the body needs a cross-drilled outlet. For [LZZ’s made-to-drawing turned fittings](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-turned-fittings-connectors-and-flanges-manufacturer/), show the usable length of the flats, outlet position and remaining wall on the section. We review tool access and inspection with you. The catalog number alone can’t tell you whether the custom body will fit or what pressure it can withstand. Our standard machining scope excludes pressure and leak tests.

## How much usable thread engagement does the fitting need?

Start with the overlap the design requires under load. The exposed threads on an assembled fitting tell you little about the full threads carrying that load inside the port. When comparing parallel vs tapered fitting threads, pay particular attention to the reference plane. On the tapered end, the applicable standard or drawing sets the gauge position and axial limits.

On a parallel end with a separate seal, trace the travel from first contact to the installed stop. Show the entrance chamfer, the first and last full threads, the runout, any relief and the blind end. Check whether the nose or thread runout could stop travel before the seal reaches its specified compression.

**Example with an M16 × 1.5 parallel thread.** Suppose the nominal distance from the first full thread to a fixed shoulder is 9.0 mm. At a pitch of 1.5 mm, the span covers 9.0 ÷ 1.5 = 6 nominal pitches. Counting those pitches as fully engaged turns would ignore the female lead-in and the depth of its full thread.

Overlay the two sections at the seating position and allow for tolerances on both stops to find the usable thread engagement length. Fittings with side outlets need a further check. Where will the outlet point once the seal seats? A perfectly positioned hole in the loose body can face a panel after tightening. If orientation matters, define the acceptable installed angle and the approved means of adjustment.

A gauge can reach its reference plane even when the nose of the fitting hits an internal shoulder. For a first-article fit check, use the specified mating part or a fixture that reproduces the relevant locating surfaces, stop and seal. Keep the mating part number, revision and seating result alongside the gauge reading. If the finish changes, the inspector can see which checks to repeat.

## Brass vs stainless steel fittings in service

When you select an alloy for a threaded fitting, consider what happens after the process fluid drains away. A cleaning agent may stay trapped in a crevice between wash cycles. Check both exposures, the temperature range, pressure, mechanical loads, adjacent metals and seal compound. The design engineer should identify acceptable grades and stock conditions for the pressure boundary, including any regulatory or documentation requirements at the destination.

If both grades qualify, compare machining, finish and installation costs for the finished parts. Our [copper and brass machining guide](https://www.lzz-cnc.com/capabilities/copper-brass-cnc-parts/) explains how to specify the grade and protect finished threads and sealing surfaces. A supplier proposing a substitute should say which material properties and inspection requirements would change so the engineer can review them before purchase.

Some combinations of stainless steel are prone to [thread galling](https://assda.asn.au/publications/technical-faqs/galling-and-its-control). If the wrench suddenly meets resistance, the threads may be binding while the seat is still open. Check the approved assembly instructions for the material pair and finish, including permitted lubricants or treatments and the tightening method. A procedure developed for a brass part can give a different result on stainless steel.

Where the order calls for a heat or lot certificate, keep the link from the stock to the finished batch through machining, plating and testing. Record the accepted grade, condition and finish against the drawing revision. A buyer reordering from an old sample can’t identify the alloy by color.

## Where does the fitting seal?

Trace the fluid path through the assembled section. In a thread-sealing joint, identify the mating threads and the approved installation products. On a face-sealed threaded fitting, sealing faces need to be clearly marked. Show the gasket between them if the design uses one. [Swagelok’s overview of small-bore fittings](https://www.swagelok.com/en/blog/small-bore-tube-fittings-key-differences) illustrates how the sealing contact changes with the connection.

### How to dimension the O-ring groove

For O-ring groove fittings, choose the ring before setting the groove dimensions. Give its part number, size and compound along with the fluid, pressure and temperature range. You can measure a worn groove to investigate a leak. Its dimensions alone tell you little about the original elastomer or intended compression.

Show groove width and depth, entry chamfers, supporting surfaces and the assembly gap. Check how tolerances on the shoulder, gland and mating face combine after coating. A shoulder can stop the fitting early. A nearby corner radius can leave the ring without support as the parts expand. The [Parker O-Ring Handbook](https://www.parker.com/content/dam/Parker-com/Literature/O-Ring-Division-Literature/ORD-5700.pdf?BtThxW=gAjJMV#page=98) shows how pressure direction affects face seal groove dimensions. Use the [material and gland guidance](https://www.parker.com/content/dam/Parker-com/Literature/Praedifa/Catalogs/Catalog_O-Ring-Handbook_PTD5705-EN.pdf) for the selected application.

On a narrow sealing band, a roughness trace that crosses onto a radius includes part of the corner. Mark the working band, surface texture and allowable edge or scratch limits. Agree on a fixture or an alternative measurement method if the probe can’t reach it. A thicker gasket or a different ring may move the contact beyond the band you inspected.

### What does a leak test cover?

A thread gauge checks the specified thread. Our [dimensional inspection](https://www.lzz-cnc.com/factory/#inspection) can also cover the seat, bore and their relationship to the drawing datums. For a machined fitting leak test or pressure test, name the governing procedure and who will assemble, test and report the joint.

For a leak test, state the medium, temperature, pressure or pressure differential, settling time, measurement interval, detection method and acceptance limit with units. Record the plugged ports, mating hardware, seal, assembly method, body revision, lot and finish with the result. Gas and liquid results from different setups aren’t interchangeable.

Plan how to remove residual test fluid from narrow passages if cleaning is required. After a change to the seat, seal or coating, review the affected wall thickness, engagement and contact area. Repeat the checks the change affects before approving the new configuration.

## Which surfaces need masking before plating?

A note calling for “protected threads during surface finishing” leaves the finisher guessing where to stop the mask. Mark the boundary at the lead-in and the permissible transition next to the seal. On a threaded fitting, plating allowance can vary by feature. Specify the permitted coating thickness and distribution for each one. We use those limits to plan machining sizes before plating. For instance, a coated shoulder beside a bare thread still has to stop the fitting at the right depth. Include the added thickness on that shoulder when checking how far the male end can enter the port.

| Feature | Drawing or inspection requirement |
| --- | --- |
| Internal and external threads | Designation, gauge, inspection stage and portions that must stay bare |
| Land, cone or gland | Contact dimensions, surface finish and boundary of the coating or mask |
| Passage and transition | Cleanliness, burr limits and permitted surface treatment |
| Wrench flats and body | Finished size, tool clearance and any appearance requirements |
| Batch records | Drawing revision, coating lot, rework approval and final inspection results |

A ridge at the mask edge can hold the seal off its seat. Chasing a coated thread can restore fit while exposing base metal where protection is required. Any approved rework needs a check of fit and coating coverage. Review a change in coating chemistry against the service requirements and any applicable approvals.

A dimensional report issued before plating describes work in progress. Agree who will check the [threads and masked areas after treatment](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/#masking-and-threads) as well as the seat and bore, and trace the results to the coated lot. If the process calls for cleaning, sizing or local coating removal, schedule the final checks after that operation.

## Which datums locate cross-holes, bores and wrench flats?

For threaded fitting bore alignment, start with the bore or turned diameter that centers the part in service. The seating shoulder sets the axial position. A round diameter alone lets the part rotate in the fixture. When a side hole has to line up with a flat or panel port, add an angular reference. Our [turning and secondary milling example](https://www.lzz-cnc.com/machined-parts/machining-examples/turning-then-milling-cylindrical-parts/) shows how the machinist carries those references into the next setup.

On cross-drilled threaded fittings, the entrance can look clean while a burr hangs inside the main bore. Section the intersection and show diameters, depths, blind ends, minimum remaining wall and edge requirements. Mark where a loose chip or a restriction would affect the equipment. Specify cleanliness limits and inspect the intersection before another operation closes off access.

When we plan [CNC turning](https://www.lzz-cnc.com/capabilities/cnc-turning-service/) at [LZZ Precision](https://www.lzz-cnc.com/about/company-profile/)’s [Hangzhou workshop](https://www.lzz-cnc.com/factory/#workshop), we check whether tools can reach the internal shoulder and whether we can cut, deburr and inspect the passage. If the only practical route involves an access hole and plug, the designer must approve the change and show how the plug seals.

Machined wrench flats on fittings need enough length for the jaws to grip. Even with the correct width across flats, a chamfer or adjoining shoulder can leave too little room. Check the wall behind each flat and its angle to the outlet. Try the intended wrench on the first article in the assembly, allowing room to swing the handle.

## What to send for a quotation

Send the current model and [dimensioned drawing](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/) with both mating connections, the installed section, internal passages and [material and finish requirements](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/). For [custom threaded fittings](https://www.lzz-cnc.com/resources/ordering/order-custom-threaded-fittings-and-adapters/), say whether you need a machined body or a complete assembly. List seals, plugs and inserts by part number and identify who supplies each.

Use the [RFQ checklist](https://www.lzz-cnc.com/resources/ordering/rfq-checklist/) to specify quantity, marking, protective packaging, destination, gauges, reports and traceability. If you need flow, leakage, pressure or structural testing, include the method and limits. Before comparing unit prices, check which offer covers the hardware, assembly and tests. When you buy the body alone, ask the assembly shop to record the body revision and lot on its test report.

## Frequently asked questions

### Can NPT and BSPT fittings connect if they start by hand?

No. The first turns can feel convincing even when the profiles differ. Use the [thread identification guide](https://www.swagelok.com/downloads/webcatalogs/en/ms-13-77.pdf) to narrow down the options and confirm each port with the equipment maker. Use an adapter designed for the two connections, then gauge each end against its own specification and follow the approved assembly procedure.

### How much engagement does a parallel thread need?

Use the overlap required for the particular thread pair, load and retention method. Check the full threads still in contact when the seal seats, accounting for the lead-in, runout and blind depth. A seating trial should record which mating part you used and how much thread engaged.

### Should I choose brass or stainless steel for a custom fitting?

Check the proposed grades against the fluid, cleaning process, temperature, loads and mating metals. If both meet the service requirements, compare the finished cost and assembly procedure. Have the responsible engineer approve substitutions and tie the grade and stock condition to the delivered lot.

### Can a gauge tell me whether an O-ring fitting seals?

No. A thread can pass the gauge check even if the O-ring never touches the mating face. Inspect the gland and contact band separately. Where the specification requires a leak test, use the approved ring, mating part and finish. Record that combination so a later substitution gets its own review.

### What should I inspect on a finished cross-drilled fitting?

Check the threads, sealing surfaces and cross-hole location from the drawing datums. Verify outlet orientation, masking, edge condition and passage cleanliness. Identify any internal edge inspected before it became inaccessible. For a fit trial or leak test, keep the setup and method with the finished part’s inspection record.

## Sources

- [ASME B1.20.1 · General-purpose inch pipe threads](https://www.asme.org/codes-standards/find-codes-standards/b1201-pipe-threads-general-purpose-inch)
- [ISO 7-1 · Pipe joints that seal on the threads](https://www.iso.org/standard/20819.html)
- [Pneumatics Ireland · BSPP and BSPF parallel threads](https://pneumatics.ie/british-standard-pipe-thread-parallel-bspp-bspf-inner/)
- [ISO 228-1 · Pipe threads for joints that seal elsewhere](https://www.iso.org/standard/33777.html)
- [ISO 6149-1:2022 · Metric ports with O-ring sealing](https://www.iso.org/standard/83385.html)
- [LZZ Precision · Copper and brass CNC machining](https://www.lzz-cnc.com/capabilities/copper-brass-cnc-parts/)
- [Parker · O-Ring Handbook, face seal glands](https://www.parker.com/content/dam/Parker-com/Literature/O-Ring-Division-Literature/ORD-5700.pdf?BtThxW=gAjJMV#page=98)
- [LZZ Precision · Turning and milling cylindrical parts](https://www.lzz-cnc.com/machined-parts/machining-examples/turning-then-milling-cylindrical-parts/)
- [Swagelok · Thread and end connection identification guide](https://www.swagelok.com/downloads/webcatalogs/en/ms-13-77.pdf)
- [Parker · Core Brass Connectors, pipe thread designations](https://www.parker.com/Literature/Brass%20Products/3580-Core-Brass.pdf#page=187)
- [Swagelok · SS-4-HN-4RT hex nipple](https://products.swagelok.com/en/c/hex-nipples/p/SS-4-HN-4RT)
- [LZZ Precision · Turned fittings, connectors and flanges](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-turned-fittings-connectors-and-flanges-manufacturer/)
