---
sourceId: "G14-A2"
category: "technical-guides"
slug: "peek-machining-grades-tolerances-and-finish"
title: "PEEK machining grades, tolerances and finished surfaces"
seoTitle: "PEEK Machining Grades, Tolerances and Surface Finish"
description: "Compare unfilled, glass-filled and carbon-filled PEEK for machined parts. Specify tolerances, stress relief, thin-wall threads, finish and cleanliness."
published: "2026-12-02"
image: {"id": "g14-a2-cover", "src": "/media/source-details/peek-parts-poster.webp", "width": 480, "height": 847, "alt": "Finished PEEK parts with rows of mounting holes and narrow slots", "caption": "Finished PEEK parts from the LZZ workshop video archive.", "origin": "original-video-frame"}
sources: ["https://www.ensingerplastics.com/en-gb/shapes/tecapeek-gf30-natural", "https://www.ensingerplastics.com/en/faq", "https://www.victrex.com/-/media/downloads/datasheets/victrex_tds_450ca30.pdf", "https://www.victrex.com/en/products/polymers/peek-polymers/450g"]
---

A PEEK guide and a PEEK insulator can call for very different grades. Glass reinforcement may stiffen the guide and change wear at the rail. Carbon reinforcement can change an insulator's electrical behavior. Choose the grade from the working load, contact and temperature, then set tolerances for the way the finished part will be measured or installed.

## Pick unfilled or glass-filled PEEK using the load case

A PEEK guide needs the grade that meets its load, temperature, wear and mating-surface requirements. The fiber that helps carry load may also change the electrical behavior or scratch the rail. Your design check has to establish those results on the grade and counterpart that actually meet.

You can make the stock choice after locating the force path. A bolted spacer holding a reference plane sees compression, persistent preload and heat. A guide shoe sees sliding contact, and a snap feature depends on how far the section can bend. Unfilled PEEK has a different response to those demands than a glass fiber reinforced grade. You need to know how the supplier's listed data were generated, including stock or molded specimen, direction, temperature and test method. A useful comparison looks at the finished geometry using properties relevant to that geometry and duty ([Victrex 450G information](https://www.victrex.com/en/products/polymers/peek-polymers/450g)).

A named natural semi-finished stock and a named GF30 product make a usable comparison. Ensinger describes TECAPEEK GF30 natural as a 30 percent glass-filled material with improved dimensional behavior for its intended uses. The supplier also notes that exposed glass fibers can abrade mating surfaces in sliding applications. A stiff part of the same size can move the wear problem onto a rail. Your designer needs the rail material, finish and contact pressure, and test the actual pair if it runs under significant load ([Ensinger TECAPEEK GF30 natural](https://www.ensingerplastics.com/en-gb/shapes/tecapeek-gf30-natural)).

The form of the blank also belongs in the comparison. A structural bar and extruded plate may have different directions of interest. Show how the long or highly loaded feature lies in the blank and ask the shape producer whether it supplies directional test data. For a large pocket, make sure usable stock dimensions include enough edge and face material for location and finish. If the exact compound is mandatory, record what evidence can identify it after machining and on future orders.

A material qualification decision should say what can change. One grade may meet the deflection limit with a thinner section. The altered geometry still needs a check for local screw load and gradient through the section. Another may be easier on a mating surface but require a larger section to stay inside the clearance. Run both alternatives against the same acceptance conditions. When a machine shop needs approval for an alternate filler or source, keep it bounded to the properties and use conditions reviewed.

## What carbon fibers mean for electrical isolation

A material named carbon-filled PEEK may have been chosen for stiffness or wear. The carbon can also affect conductivity compared with the unfilled base. Victrex publishes separate mechanical and electrical properties for 450CA30, a carbon fiber reinforced formulation. The review starts with the maker's product data, then verify the stock actually offered. A stock converter's semi-finished shape, section thickness and fiber direction can affect what the finished part does. The color cannot establish a particular resistivity or ESD class ([Victrex 450CA30 technical datasheet](https://www.victrex.com/-/media/downloads/datasheets/victrex_tds_450ca30.pdf)).

You need to define the electrical function explicitly. An isolation spacer between two conductors needs performance at the required voltage and under the expected humidity, contamination and temperature. A static-dissipative guide needs a controlled discharge path with a specified acceptance range. Those jobs can require different grades and test electrodes. The approved electrical test should name the actual PEEK grade, specimen direction, test conditions and acceptable resistance. You need to identify whether to measure a material coupon, a part in a fixture or the finished installed assembly. Keep those results distinct in the report.

Pay attention to finished locations where current could take a different path. Contaminants on a cut face, a damp interface or a metal insert reaching close to a bracket can affect measurement. In an electrical isolation trial, set the two contact locations and the material they touch, and record dimensions through the section and along the exposed surface. A removable fastener or mounting washer belongs in the trial if it is present in real use. Recheck after the intended cleaning or thermal cycle if that state can change the result.

The supplier needs procurement with a complete designation and a test definition. Where a customer requires a particular producer and formulation, retain the batch evidence and name which substitution would need renewed review. A stock offering advertised as bearing grade may use carbon, other fillers or a blend. You can read its datasheet and ask for applicable measured properties. The same documentation step helps build a defensible qualification for glass-filled and unfilled options when the electrical design has little margin.

## Find the dimensional limit that matters in service

The useful dimensional limit is the one that protects fit in use, after thermal movement or clamping changes the free dimensions. Your notes should include the mate and fastener positions on the released drawing so the inspector can verify the movement allowance separately from the spacer's overall size.

You can put a tolerance around what the assembly can accept. A room-temperature gauge reading on the outside of a dry plate says little about its installed clearance when it sits alongside aluminum during heat-up. Your team can establish the approved stock, working temperature, longitudinal orientation and reference surfaces at the start. Then calculate the likely movement or use a controlled trial where material properties vary over the range. The machined faces may need to fit at a specific hot condition as well as at the drawing's reference state. The project record can include both sets of readings their own rows on the report.

**Example:** A simplified check uses a 40.000 mm starting length, a design input of 50 micrometers per meter per degree Celsius for the polymer direction under study and a 30 °C rise. Uniform free expansion would add 0.060 mm to that length. Treat the coefficient as an assumed design input for this calculation. Use the actual grade and direction, check that the chosen interval supports a linear estimate and include restraint and the mating material when you assess a real clearance.

You can set shape and position requirements for surfaces that need them. A short hole with a large chamfer might be nearly the right diameter at one point and still have taper or ovality that causes a needle to bind. Your team can put the inspection planes in a section view. The report should record gauge method, temperature, supported condition and any contact force relevant to flexible faces. On long production batches, ask the shop to report the early and late pieces or establish the sampling plan specified for the program. A useful comparison looks at trends within the same method ([LZZ machined plastic measurement guide](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/)).

A broad part can still need more than one dimensional result. You can report its unrestrained base profile for receiving, then check a feature again using the agreed locating pads and released fastening condition. A useful project record identifies the free flange and fitted flange distinctly by naming the condition on the drawing. If the receiving fixture taps the part into place, note the actual loading sequence. The machinist can tell whether a change comes from the part, the gauge or the way the assembly constrains it.

If the PEEK part locates on a pin, a useful comparison takes readings from the same surface in two conditions. One is the free part at the agreed reference temperature. The other is its position in the approved assembly or fixture. Recording both shows whether the fit changed from expansion, constraint or support. Any acceptance limit comes from the application rather than the illustrative expansion coefficient above.

## When stress relief changes the machining sequence

Ask the stock maker what condition is supplied. A catalog line identifying extruded stock doesn't give all the thermal history. Your report should show whether the purchased shape has already received stress relief, and request applicable processing recommendations for that grade, reinforcement and section. Removing a large volume asymmetrically can make stresses apparent even with dimensionally stable material. A part can also move when its clamping load comes off ([Ensinger guidance on machining stock polymers](https://www.ensingerplastics.com/en/faq)).

Build the process around the measured feature. An enclosure scoop with a floor much thinner than the rim might benefit from roughing on both sides where the geometry permits, finishing with a stable set of supports, and checking shape after release. If a thermal step is indicated, have an approved provider specify the treatment for the actual shape, including handling and verification. Reserve adequate stock to refind the datums and finish the part after any expected movement. The review should cover the effect on the schedule and traceability before a run is committed.

A simple comparison on representative pieces can help settle the sequence. Track the stock lot, blank orientation, cut allowance and pre-treatment readings. After roughing or a controlled treatment, record the result in a comparable condition. Finish those pieces and check the same critical features again after the part is free and conditioned. If a particular wall changes primarily with the clamping method, altering support and cut distribution may be a better starting point than adding another heat cycle.

Late dimension changes are expensive if secondary work has already been completed. If a part has to be cleaned and packed individually, confirm the timing of any annealing or condition change before scheduling those final stages. Coordinate with the material producer on whether a test requires additional conditioning after treatment. A record tied to the selected grade and planned machining route helps the next purchase reproduce an accepted process, even when machining is carried out with different equipment.

## Check the wall before specifying a thread

A useful starting point is the fastening joint in section. Your drawing should show the minor diameter relationship to the nearest slot, counterbore or outside wall. The drawing should mark the effective length of full thread, screw tip clearance and the required depth before a blind hole bottoms. A thin wall that is adequate as a guide can deform as a fastener tightens. The check should include the pressure the screw head applies under its washer, the expected temperature and the effect of repeated access. The housing drawing should identify which member carries the load.

Your specification should state the fastener mate and anticipated installation, including number of removal cycles if known. A useful comparison looks at a cut thread, a supported insert, a through-fastening arrangement or a captive nut according to the geometry and application. The supplier needs any limits on hardware material, electrical contact and embedded components. Insert makers specify dimensions and installation procedures for particular designs. For a polymer at elevated temperature, ask about retention and load over the planned duty using representative samples. You can retain test methods and acceptance with the engineering record.

A thread callout alone leaves several checks unstated. Your shop needs to know where usable engagement begins and whether a partial leading thread can sit within the available depth. The drawing should specify how to check the thread and inspection state before and after any cleaning or hardware installation. If a gauge is used, define the standard and inspection depth with the drawing. For narrow blind holes, require inspection for loose chips where they could sequester out of sight and move into the installation later.

A pocket wall can also influence bore or thread position. Thin parts may flex during tool entry and recover after clamping. The supplier needs a locator fixture or identify the relevant support in the drawing if the actual condition demands it. For a threaded hole parallel to a thin face, measure or verify location in the same supported condition used to inspect mating features. Pair the geometric limit with a representative assembly test if an approved first-article check needs engagement and clamp performance.

## Make finish, burrs and cleanliness inspectable

Separate visible, bearing and sealing surfaces into zones. A sealing face should identify the relevant texture parameter and any restriction on scratch direction or steps across the path. A bearing surface can require a representative run against its partner when roughness and fiber exposure affect wear. A cosmetic profile may rely on a viewing instruction and reference sample. Label these on the drawing. A narrow groove with a required surface finish needs accessible inspection or an agreed equivalent method ([LZZ plastic machining capability and finish scope](https://www.lzz-cnc.com/capabilities/plastic-machined-parts/)).

The drawing can show the edges where a rolled burr could scratch a seal or release into an assembly. Add edge breaks only where they can be measured without changing a functional landing or inlet. The inspector should check intersecting holes, the exits of blind features and the roots of short threads. A cross-hole can leave a small piece of stock extending into the bore even where the exterior looks smooth. You can discuss tool access, inspection and the handling of exposed fibers on the specific reinforced grade. Your report should record the condition after the last deburring step.

A cleanliness requirement needs a measurable basis where it matters. The specification should name the surface or volume of concern, any prohibited fluids or residues, and the method and criterion for release. For a controlled application, add gloves, packaging and any limits for opening or transferring parts during inspection. A supplier familiar with general visual inspection may require a qualified third party for a specified particle or residue measurement. Your request can include the method and capability explicitly to establish a comparable quote.

| Drawing or order item | What the inspection plan needs |
| --- | --- |
| Seal or sliding face | Named band, roughness method, direction and acceptable visible damage |
| Functional edge | Defined break or protected edge with a clear burr criterion |
| Blind bore or cross-hole | Access and verification method after cleaning |
| Clean packaging | Packing material, labels, handling and the point at which acceptance applies |
| Reinforced material | Actual grade and criteria for fiber exposure at relevant surfaces |

## Common questions

### Does a close PEEK tolerance always require annealing?

Start with the stock maker's supplied condition. Use measurements after roughing or unclamping to see whether the geometry moves enough to affect the fit. When an approved thermal step is needed, allow for the resulting movement before the final cut.

### How should a cleaning requirement cover a blind hole?

Specify the residue limit and a verification method the supplier can use on the actual hole. Where contamination affects service, state the required condition at delivery and how the cleaned part should be packed.
