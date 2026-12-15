---
sourceId: "G03-A2"
category: "technical-guides"
slug: "turning-bore-shoulder-seal-design"
title: "CNC turning design for deep bores, shoulders and seals"
seoTitle: "CNC Turning Design for Bores, Shoulders and Seals"
description: "Review deep-bore reach, internal shoulders and seal surfaces for CNC turning. Define live-tool access, thin-wall support and finished fit."
published: "2026-12-07"
image: {"id":"g03-a2-cover","src":"/media/product-photography-20261018/p06-1440.webp","srcset":"/media/product-photography-20261018/p06-320.webp 320w, /media/product-photography-20261018/p06-480.webp 480w, /media/product-photography-20261018/p06-800.webp 800w, /media/product-photography-20261018/p06-1120.webp 1120w, /media/product-photography-20261018/p06-1440.webp 1440w","width":1440,"height":1080,"alt":"Threaded brass collar with a turned bore and side windows","caption":"Collar reference from the LZZ gallery, showing a bore and side openings. A section through the ordered part defines the working diameter, shoulder and any seal land.","origin":"image-reference"}
sources: ["https://www.sandvik.coromant.com/en-us/knowledge/general-turning/internal-turning","https://cdn.skfmediahub.skf.com/api/public/093bfdd5380c6c45/pdf_preview_medium/093bfdd5380c6c45_pdf_preview_medium.pdf#page=31"]
---

## Quick Answer

CNC turning of deep bores is limited by how far the boring bar sticks out past its support and by what fits through the narrowest entrance. The boring bar loses stiffness each time the overhang increases by another bar diameter. Enlarge the entry where the design permits a thicker bar. A bar that reaches the seat still needs room to cut, withdraw and carry chips out. Give the working diameter, shoulder, seal track and locating axis separate requirements so each is measured on its own. For a thin sleeve, agree the support and temperature for inspection, because a bore that fits in the chuck can move on release, after finishing or when pressed into its housing.

## When should the lathe mill the extra feature?

When you weigh live tooling vs secondary milling, use live tooling when the chuck already holds the working reference and a live tool can reach the feature; use a separate mill when the feature needs another orientation, a wider tool choice or a simpler hold. A cross hole, a simple flat or a radial slot usually stays on the turning center, where the combined operation avoids rebuilding the turned axis on a second machine. Whether it really fits depends on the chuck, the turning center, the tool and what sits behind the feature.

If your part has a large flat or a hole pattern facing another direction, it usually goes to the mill. The new setup then has to locate the turned axis and any angular reference the drawing calls for. If your drawing shows a clocked hole but gives the shop no feature to clock from, neither route works until someone adds that reference at drawing review. On parts like this, CNC turning vs milling is rarely an either-or choice; it is a question of which features each machine makes and how the reference passes between them.

Our [turned-then-milled machining study](https://www.lzz-cnc.com/machined-parts/machining-examples/turning-then-milling-cylindrical-parts/) shows off-axis features planned around a turned body, and the photographed part went through a separate milling setup, not live tooling. Your part's function decides how much the clocking matters. A collar flat that only takes a wrench needs room and a usable surface. A flat that must face a drilled passage on a manifold needs its angle and intersection right, or the opening does not line up.

One clamping saves you relocation time. It does not prove that the stock was held without distortion or that every feature was reachable. A second mill setup works just as well when the relationship can be recovered and checked, so compare routes on the finished check, not on the number of clampings.

| Geometry on the drawing | Route worth reviewing | Evidence needed to decide |
| --- | --- | --- |
| One or two accessible radial features | Live tooling in the turning setup | Chuck and tool clearance plus the clocking relationship |
| Wide flat or several orientations | A separate milling fixture | Recovery of the working axis and correct angular origin |
| Fine locating feature across operations | Either route with a controlled datum transfer | Gauged position and alignment on the finished part |
| Hole intersecting an inner passage | A route with an agreed clearing and check method | Section view, edge condition and verification at the intersection |

## How far can a boring bar or groove tool reach?

In CNC turning of deep bores, the bar, insert, holder and chips all need room at the working depth, and your inspector needs a gauge that reaches the same spot. An entry that looks open in the model often narrows under a lip. A small entrance then stops a larger bar from reaching a diameter further in, and you can cut the feature yet have no room for the gauge the drawing assumes. Opening a noncritical seat, machining from the other end or another agreed route usually fixes it.

**Example:** A deep seat needs an 80 mm reach from the tool support. With a 16 mm bar, the reach is 5 bar diameters. If the entrance allows a 20 mm bar with the same overhang and enough side and chip clearance, the ratio drops to 4, and the stiffer bar gives the machinist a better route to review. The ratio alone does not prove stability. The [Sandvik Coromant Silent Tools application guide](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/566395ec-d74f-4b6c-a966-3f812baf7072/c-1040-166.pdf#page=4) explains why bar type and overhang have to be judged together.

An internal groove adds a sideways move, which is why a quote for CNC turning internal grooves asks for more detail. The tool passes a stepped entry and then reaches out to the groove, so your drawing needs the usable width, root diameter, sidewalls and a distance from a reference you can measure. A seal groove inside a bore also needs entry chamfers that let the installer push a seal past without scraping it. On the section view, mark where a sharp edge does harm and where a tool nose radius is allowed.

Chip evacuation is the other half of CNC turning of deep bores, and blind bores and cross passages make it harder. The shop needs a way to clear material from the cut, and your cleanliness requirement still applies after machining. Swarf hides in a blind corner where an outside view never sees it. A bore that positions a pin at depth needs its size measured at that depth; a reading at the easy-to-reach mouth leaves the real fit unknown.

When you ask us about CNC turning deep bores, we review the internal geometry against our [CNC turning capability page](https://www.lzz-cnc.com/capabilities/cnc-turning-service/) and in the quote, which flags long shafts, thin sleeves and deep bores for a support and tool-reach check before a close fit or runout limit is set. Send the assembly section with the profile. We will then propose noncritical changes that improve tool or gauge access without touching a working seat.

## How do you control a fitted diameter and shoulder position?

Give them separate jobs on the drawing. Your CNC turning diameter tolerance sets the radial fit; the shoulder position sets where the mating part sits along the axis. A shaft can meet its bearing diameter limits and still leave the bearing short of its installed position if the shoulder is misplaced or the corner radius holds it off. Show which seat and face mate, and what limits they must meet together.

Dimension the CNC turning shoulder position from a functional reference. A face that bears against the equipment makes a good axial origin. A free end cut in another operation is easier to pick in CAD, but its variation lands in the wrong part of the assembly. When your engineer dimensions the shoulder straight from the face that governs the installed position, the machinist and inspector both know which face to protect through the route.

If your step has two working diameters, it often needs more than two size limits. You may need alignment to the running axis or a form limit on a seat. A sleeve bore that supports an inserted pin gets checked over the supporting length, with the end chamfer excluded. Our [shaft and sleeve fits guide](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/) separates size, location and running variation, and explains why a roundness reading or a few diameters cannot replace a specified runout result.

Match each requirement to the setup your inspector will use. A micrometer reports size where its anvils reach; it does not measure roundness or alignment between seats. A deep bore, a narrow groove or a recessed shoulder needs another gauge or a coordinate measurement. Your report names where each reading was taken and the state of the part, and keeps it apart from any dimension that applies before finishing.

A quick assembly sketch shows which shoulders count. Draw the bearing, spacer or sleeve against its contact face and mark any edge that must clear. Where two shoulders locate different bought-in parts, give their axial relationship directly instead of leaving a supplier to stack independent distances. Small stack-up differences decide whether the part seats or stops on a radius.

## What finish does a turned sealing surface need?

It needs the CNC turned sealing surface finish your seal maker specifies for that seal and duty. The right finish depends on shaft size and tolerance, running direction, speed, material, roughness and the type of texture. On your part, a static gasket at a shoulder contacts very differently from a rotating lip on a shaft. Mark the full band the seal uses and the condition in which the limits apply.

Roughness is only part of the answer. Turning leaves a helical lead, and on a dynamic lip that lead pumps oil differently from a surface with the same average roughness and a different lay. Take the roughness parameter, texture direction and permitted lead from the seal instructions, along with hardness or treatment where they are specified. SKF's [radial shaft seal technical information](https://cdn.skfmediahub.skf.com/api/public/0901d196802a262e/pdf_preview_medium/0901d196802a262e_pdf_preview_medium.pdf#page=72) is one manufacturer's example of a running surface with its own requirements, and its data covers only the seal families and conditions SKF defines.

On your seal band, a tool change leaves a step line even when the rest of the band meets the CNC turning surface roughness limit. A scratch across the contact or a burr on the installation edge damages the seal just as surely. Name those defects so the inspector can look for them, instead of relying on a broad appearance note. If the roughness stylus cannot follow a narrow contact band, settle the location and method before machining.

Where the seal maker or your drawing calls for grinding or another finishing step after turning, the route reserves an allowance for the material that step removes. We price it together with the final check when the seal model, duty and acceptance conditions come with the inquiry.

Keep your sealing interfaces apart on the order. A fitting often has a machined thread and a separate face that seals against a washer; thread gauges and a measured face do different jobs. Our [fitting thread and seal guide](https://www.lzz-cnc.com/resources/technical-guides/choosing-thread-and-seal-requirements-for-machined-fittings/) covers what to specify when both sit on the same turned part.

## How do material and treatment change final dimensions?

Material sets how the part behaves during turning and inspection, and the last treatment sets which dimensions you actually receive. Among our CNC turning material options, the turning page lists 6061 and 7075 aluminum by temper, 303, 304 or 316L stainless, C11000 copper and C36000 brass, and POM, PTFE or PEEK by exact grade. A stainless shaft, an aluminum fitting and a plastic sleeve can share one outline and still cut and measure differently. Stock form counts too: a nominal tube size does not guarantee that its ID and OD clean up evenly once the sleeve is cut.

You need CNC turning post treatment dimensions on their own line of the drawing. Heat treatment changes geometry and material state, and a coating builds on a fit, which is why our turning page asks you to mark fitted areas to protect and the dimensions checked after anodizing. A machining pass after treatment restores a critical size when the resulting bare surface is acceptable. The order names the starting stock condition, any treatment or masking, and the dimensions that apply to the delivered part.

Measure your thin sleeve with a close bore using the support and temperature specified for its material. Plastics grow with temperature and moisture, and a caliper or contact gauge with too much force deflects the wall. Our [guide to measuring machined plastics](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/) works an illustration with an assumed coefficient: a 100 mm dimension moves about 0.10 mm over a 10°C rise. If the sleeve is accepted pressed in place, define that assembled bore separately.

Your treatment certificate and the dimensional report must point to the same parts. A receiving technician holding a hardness report for one batch and dimensions for another cannot check the delivered piece against both. A lot or serial number on each report solves that, and we agree the material and finish paperwork with you using our [finished-interface checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/).

## How do bending and clamping limit long or thin parts?

In CNC turning long slender parts, unsupported length against diameter decides how far the part springs away from the tool, and that error shows up in size and form. A tailstock or steady rest fixes most of it where the geometry allows support and the drawing allows contact. Send the full length, working diameters, permitted support points and the features that get measured, and the shop can plan support before quoting you a tight limit.

Thin-wall sleeves fail differently. When you order CNC turning thin wall sleeves, chuck pressure is the risk: it squeezes the bore out of shape while the part is held, so a reading in the chuck looks good and the part springs back on release. Soft jaws, a wider contact or support on a suitable surface cut the strain. Keep your in-process checks under clamping apart from the final results in the free, supported or assembled state your drawing requires.

In both cases, CNC turning workholding limits decide the result, and the fix is often material left on the blank. A holding extension or support diameter gives the shop a way to reach a long inside feature, and leaving room for it in the blank saves remaking a fixture. Your designer shows whether that extra stock may be cut off afterward and which report applies once it is gone.

If one end of your shaft locates in a bearing, its final length and surface count far more than how far the stock projects from the chuck. A short extra land works as a temporary hold, but it adds a cutoff and a finishing step, so your drawing still needs the seat length, shoulder and acceptable end shape. With those fixed, we can discuss workholding without touching the area the bearing uses.

For a route review, send the section through the deepest features, the blank dimensions if you supply it, the working fits and the seal finish through our [turning inquiry](https://www.lzz-cnc.com/quote/). We will come back with where the tool or fixture needs space and where the finished part has to be measured.

## Frequently Asked Questions

### Is live tooling always more accurate for cross holes?

No. Live tooling keeps the turning datum for a cross hole when the tool and support fit the part, but accuracy still depends on access, workholding and the finished measurement. A separate mill suits a more demanding pattern when its fixture locates the intended axis and angular reference. Compare the routes each shop proposes for your features and, above all, how each plans to prove the relationship on the finished part.

### Can a deep groove be cut through a smaller bore entrance?

Often, yes, if the groove tool and holder pass the entrance, reach the groove and clear the part while cutting and withdrawing. Entry size, groove width and depth and the tool shape decide it, and chips need room too. Send a section drawing with the groove dimensions and permitted edge radii, so the shop can review tool access and how it will measure the groove before quoting.

### Will a correct turned diameter place the shoulder correctly?

No. The diameter controls the radial fit; the shoulder needs its own axial dimension from a named reference. A bearing can still stop short if the shoulder corner radius interferes with its chamfer. State which surfaces mate, then give the axial dimension, corner or relief and the measuring condition needed to verify the assembly. Two correct sizes do not add up to a correct position.

### What roughness should I put on a shaft seal contact?

The value your chosen seal maker specifies for that seal and duty, not a generic number. The contact usually needs a roughness parameter, a texture direction and limits on lead and damage. Mark the band the seal runs on and the treatment stage at which the limit applies. A value borrowed from another seal family leaves the shop without the acceptance condition your equipment depends on.

### Why can a sleeve bore change after it leaves the chuck?

Because chuck pressure distorts a thin sleeve while it is held, and the bore springs back on release. Temperature and gauge force move some materials further, plastics most of all. Agree the support and final measurement state with your supplier and record it beside each result. If the sleeve is pressed into a housing, add a separate check of the assembled bore.

## Sources

- [LZZ Precision: Turning then milling cylindrical parts](https://www.lzz-cnc.com/machined-parts/machining-examples/turning-then-milling-cylindrical-parts/)
- [Sandvik Coromant: Technical guide (C-1040-166), p. 4](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/566395ec-d74f-4b6c-a966-3f812baf7072/c-1040-166.pdf#page=4)
- [LZZ Precision: CNC turning service](https://www.lzz-cnc.com/capabilities/cnc-turning-service/)
- [LZZ Precision: How to specify fits and runout on turned parts](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/)
- [SKF: Rolling bearings catalogue, p. 72](https://cdn.skfmediahub.skf.com/api/public/0901d196802a262e/pdf_preview_medium/0901d196802a262e_pdf_preview_medium.pdf#page=72)
- [LZZ Precision: Choosing thread and seal requirements for machined fittings](https://www.lzz-cnc.com/resources/technical-guides/choosing-thread-and-seal-requirements-for-machined-fittings/)
- [LZZ Precision: Why machined plastic parts need defined measurement conditions](https://www.lzz-cnc.com/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/)
- [LZZ Precision: Material and finish checklist](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [LZZ Precision: Request a quote](https://www.lzz-cnc.com/quote/)
