---
sourceId: "WB-T233-N1"
category: "technical-guides"
slug: "spur-gear-vs-helical-gear"
title: "Spur Gear vs Helical Gear: What Changes for the Shaft and Bearings?"
seoTitle: "Spur Gear vs Helical Gear: Shaft and Bearing Loads"
description: "Can you keep the shafts and bearings when switching to helical gears? Calculate axial thrust and check the mating gear, housing and center distance."
published: "2027-01-01"
image: {"src": "/media/cnc-guide-details-20270101/spur-gear-vs-helical-gear-1200.webp", "width": 1200, "height": 800, "srcset": "/media/cnc-guide-details-20270101/spur-gear-vs-helical-gear-480.webp 480w, /media/cnc-guide-details-20270101/spur-gear-vs-helical-gear-840.webp 840w, /media/cnc-guide-details-20270101/spur-gear-vs-helical-gear-1200.webp 1200w", "alt": "Straight teeth on the spur gear at left and angled teeth on the helical gear at right", "caption": "Tooth geometry comparison. The two gears are alternatives for different pairs. They cannot mesh with each other on parallel shafts.", "origin": "image-reference", "id": "ahxbmna-cover"}
sources: ["https://khkgears.us/media/pk4cfvrt/gear-solutions_khk_making-the-best-selection.pdf", "https://khkgears.us/media/ftidzl4n/gear-solutions_khk_the-benefits-of-converting-to-helical-gearing.pdf", "https://www.ntnglobal.com/tool/pdf/ecalc_manual_en.pdf#page=43", "https://www.skf.com/group/products/mounted-bearings/roller-bearing-units/pillow-block-units/locating-nonlocating", "https://cdn.skfmediahub.skf.com/api/public/0901d196802809de/pdf_preview_medium/Rolling_bearings_-_17000_1_EN_pdf_preview_medium.pdf#page=94", "https://www.skf.com/group/products/super-precision-bearings/principles/bearing-selection-process/bearing-interfaces/axial-location-of-bearing-rings", "https://www.lzz-cnc.com/capabilities/", "https://www.lzz-cnc.com/machined-parts/machining-examples/custom-metal-parts-batch-examples/"]
---

On a conventional parallel-shaft drive, a switch to helical gearing means changing both gears. If the spur gear on the other shaft has to stay, order a compatible spur gear. If you can change the pair, first work out where the extra load will go.

You may be able to reuse the original bearings. That depends on the magnitude and direction of the axial thrust and on how the shaft and housing hold the bearings in place.

A helical gear can fit the shaft, clear the housing and deliver exactly the right speed ratio, yet still overload the original bearing arrangement.

For a spur gear vs. helical gear comparison, lay out three documents side by side.

- The drawings of both mating gears.
- An assembly section showing the shafts, bearings and housing.
- The bearing manufacturer's load and mounting information for the installed part numbers.

Together they show whether you have room to support a quieter gear pair and which parts you might have to change.

## Can you replace just one spur gear with a helical gear?

For two external gears operating on parallel shafts, a conventional spur gear cannot remain as the mating member of a new single-helical gear.

Spur teeth run parallel to the shaft axis. Helical teeth run at an angle. A compatible external helical pair on parallel shafts requires equal helix angles in magnitude and opposite hands, along with compatible tooth geometry.

For example, a right-hand helical pinion operating at a 20° helix angle requires a compatible left-hand mating gear with a 20° helix angle. The pinion could instead be left-hand if the mating gear were changed accordingly.

[KHK's gear selection guide](https://khkgears.us/media/pk4cfvrt/gear-solutions_khk_making-the-best-selection.pdf) explains these mating requirements for parallel-axis gearing.

So before you ask for a price, decide whether you need a spare for one shaft or a redesign of the pair.

| Existing assembly constraint | Appropriate starting point |
|---|---|
| The mating spur gear must remain in service | Specify a compatible replacement spur gear. |
| Both gears can change, but shaft locations are fixed | Evaluate a helical pair designed for the existing center distance and ratio. |
| Both gears, shafts and bearings can change | Compare complete spur and helical arrangements against the operating requirements. |
| The mating gear specification is unknown | Establish its geometry and identify who can approve changes before selecting a replacement. |

For maintenance teams ordering **custom spur gears**, retaining the original tooth orientation can preserve compatibility with equipment that must continue using an existing mating gear.

Even when both gears are being replaced, the equipment owner may require interchangeability with stocked spare parts. A conversion could create two incompatible generations of replacement gears. Resolve that issue before releasing a new pair for manufacture.

## What do helical gears improve, and what do they add?

Gear noise is often what prompts the switch to helical teeth.

With spur gears, contact begins across the tooth face relatively abruptly. With helical gears, contact develops progressively across the face. This overlap can produce smoother engagement and reduce gear-mesh noise under comparable operating conditions.

The angled teeth also generate an axial force along each shaft. That force changes the requirements for shaft location and bearing support.

[KHK's discussion of converting to helical gearing](https://khkgears.us/media/ftidzl4n/gear-solutions_khk_the-benefits-of-converting-to-helical-gearing.pdf) identifies both the noise benefit and the additional thrust that a conversion introduces.

| Design consideration | Spur gear | Single-helical gear |
|---|---|---|
| Tooth orientation | Parallel to the shaft axis | Inclined to the shaft axis |
| Engagement | More abrupt across the face | Progressive across the face |
| Nominal axial force from the mesh | Zero in the ideal gear-force model | Depends on tangential force and helix angle |
| Shaft support | Must carry transverse loads and any other assembly loads | Must also accommodate mesh-generated axial thrust |
| Replacement compatibility | Requires a compatible spur mate | Requires a compatible helical mate with the correct hand |
| Retrofit concern | Maintaining the original mesh and mounting interfaces | Maintaining the mesh while providing an adequate thrust reaction |

A helical conversion deserves closer consideration when the existing gears are a significant source of operating noise and the assembly has room for the required support.

If vibration comes primarily from bearing damage, shaft misalignment or another component, changing tooth orientation may leave the original problem unresolved. Establish the source of the noise before using it to justify a redesign.

## How much axial thrust will the helical gear generate?

Start with the force the new mesh would add to each shaft. You can estimate it from the torque, pitch diameter and helix angle.

For a cylindrical single-helical gear, the nominal tangential force is:

`Ft = 2T / d`

The magnitude of the axial force is:

`Fa = Ft × tan β`

The symbols refer to the gear under review.

- `Ft` is the tangential force at the pitch circle.
- `Fa` is the axial thrust generated by the mesh.
- `T` is the torque on the gear being evaluated.
- `d` is its pitch diameter.
- `β` is the helix angle at the pitch cylinder.

Using torque in pound-inches and pitch diameter in inches gives force in pounds-force. Using newton-meters and meters gives force in newtons.

These relationships follow the gear-load calculation in [NTN's Bearing Technical Calculation Tool manual, section 1-6-2](https://www.ntnglobal.com/tool/pdf/ecalc_manual_en.pdf#page=43).

Use the operating torque and pitch diameter of the same gear. Combining the output shaft torque with the input pinion diameter would produce an incorrect load estimate.

### Worked example — replacing a spur gear pair in a fixed housing

**Hypothetical example.** The dimensions and operating conditions below are assumptions for this calculation.

Consider a machine with two parallel shafts. The equipment owner permits replacement of both spur gears but wants to reuse the housing and bearing assemblies.

Assume the proposed helical pinion has the following operating conditions:

| Input | Assumed value |
|---|---:|
| Pinion torque | 1,200 lbf·in (100 lbf·ft) |
| Pinion pitch diameter | 4.00 in |
| Helix angle | 20° |
| Operating condition | Steady transmitted torque |
| Shaft center distance | Fixed by the existing housing |

The nominal tangential force is:

`Ft = (2 × 1,200) / 4.00 = 600 lbf`

The nominal axial thrust is:

`Fa = 600 × tan 20° ≈ 218.4 lbf`

The original spur mesh generates no nominal axial thrust in this calculation. The proposed helical mesh introduces approximately **218 lbf of axial force on each shaft**, acting in opposite directions at the mesh.

The two forces do not cancel within either individual shaft's bearing arrangement. Each shaft needs a way to transfer its own thrust into the supporting structure.

Now change only the proposed helix angle, keeping the assumed torque and pitch diameter constant.

| Helix angle | Nominal axial thrust |
|---:|---:|
| 0° (spur) | 0 lbf |
| 15° | 161 lbf |
| 20° | 218 lbf |
| 30° | 346 lbf |

Increasing the helix angle from 20° to 30° raises nominal thrust by approximately 59% under these assumptions. Any change in helix angle also requires a compatible gear-pair design.

Suppose the existing shaft arrangement has no provision for reacting axial force in the required direction. The 20° design cannot be approved for installation as drawn. Reducing the helix angle to 15° still leaves approximately 161 lbf without an adequate reaction.

If the assembly instead has a locating bearing arrangement capable of carrying the calculated combined loads, with suitable retention in the required directions, the original bearings may remain candidates for reuse.

The calculation establishes the additional thrust to investigate. It does not establish bearing life, gear strength or the maximum load during startup, braking or a jam.

## Can the original bearings stay?

Start with the bearing arrangement on the assembly drawing. The bearing designation alone cannot tell you how the completed assembly responds to thrust.

### Identify which bearing locates the shaft

A common arrangement uses one locating bearing position and one non-locating position.

The locating position establishes the shaft's axial location. The non-locating position supports radial loads while allowing relative axial movement, including movement caused by thermal expansion.

[SKF's locating and non-locating support guidance](https://www.skf.com/group/products/mounted-bearings/roller-bearing-units/pillow-block-units/locating-nonlocating) illustrates this division of responsibilities.

For the hypothetical 218 lbf load, follow the force to the bearing that locates the shaft. Two supports on a drawing do not mean that each bearing carries 109 lbf.

Other arrangements use opposed bearings that share the locating function. Their reactions depend on the bearing configuration, adjustment and operating loads.

### Check the bearing under combined loads

The helical mesh still produces transverse loads. The bearings must accommodate those loads together with the added thrust.

NTN's gear-load equations also show that the radial separating force for a helical gear depends on the helix angle and normal pressure angle. Recalculate the radial component for the proposed geometry before evaluating bearing reactions.

The bearing review should account for:

- The actual bearing designation and internal configuration.
- The distance between bearing supports and the gear's location relative to them.
- Radial and axial reactions at each bearing position.
- Operating speed, load duration and peak loads.
- The manufacturer's limits and required service life.

For applicable bearing types and loading conditions, manufacturers calculate equivalent dynamic bearing load using radial and axial load factors. [SKF's rolling bearing catalog](https://cdn.skfmediahub.skf.com/api/public/0901d196802809de/pdf_preview_medium/Rolling_bearings_-_17000_1_EN_pdf_preview_medium.pdf#page=94) describes this calculation.

A bearing's basic dynamic load rating cannot be compared directly with the 218 lbf thrust figure to establish suitability. The correct evaluation depends on the bearing and the combined loading at its installed position.

### Verify the direction of thrust

Helix hand and transmitted torque direction determine which way the mesh pushes each gear along its shaft.

This matters particularly in drives that reverse, brake under load or can be driven by the output side.

Mark the expected thrust direction on an assembly section for each relevant operating condition. Define the viewing direction when recording clockwise or counterclockwise rotation so everyone interprets the drawing consistently.

If the assembly can react thrust in only one direction, a satisfactory forward-running calculation leaves an important question open. The reverse-load condition needs its own check.

## What changes on the shaft and inside the housing?

Once you know the thrust magnitude and direction, trace how the force travels from the gear into the housing.

For one possible arrangement, the gear bears against a shaft shoulder. The shaft transfers the force through the locating bearing's inner ring and rolling elements to the outer ring. A housing shoulder or retained cover then reacts the load.

An unsupported ring or an undersized retainer anywhere along this path can limit the whole assembly.

| Feature to inspect | What to establish before approving the conversion |
|---|---|
| Gear hub and shaft shoulder | The gear has adequate axial support in the loaded direction. |
| Locknut, spacer or retaining ring | The specified retention method can carry its assigned axial load. |
| Bearing seats and shoulders | The bearing rings receive the required support without interference at the corner radii. |
| Housing bore and end cover | The housing can retain the locating bearing under thrust. |
| Non-locating bearing position | The intended axial movement remains available. |
| Gear face and adjacent components | The assembled gear clears covers, seals and neighboring parts throughout permitted movement. |

A key that transfers torque does not, by itself, establish how the gear is held axially. Check the separate retention features on the shaft drawing.

Likewise, adding a spacer to remove visible axial movement can interfere with the movement required at a non-locating bearing. [SKF's guidance on axial location of bearing rings](https://www.skf.com/group/products/super-precision-bearings/principles/bearing-selection-process/bearing-interfaces/axial-location-of-bearing-rings) explains how ring retention depends on the bearing's function in the arrangement.

For the hypothetical conversion, finding room for a new retaining nut could require a longer threaded shaft end. That change might then conflict with the existing end cover. Reviewing the assembly section early helps expose these dependencies before parts are ordered.

## Will a helical gear pair fit the original shaft spacing?

Fixed bearing bores establish the distance between the shaft axes. A replacement pair must mesh correctly at that distance while delivering the required ratio.

A helical pair can be designed to preserve the existing center distance in some applications. Simply carrying over the spur gears' tooth counts and selecting the same nominal normal pitch can change the required spacing.

KHK's [helical conversion example](https://khkgears.us/media/ftidzl4n/gear-solutions_khk_the-benefits-of-converting-to-helical-gearing.pdf) discusses how the selected tooth system affects this constraint.

When evaluating **custom helical gears** for an existing housing, request a proposed pair drawing that confirms:

1. Both gear axes remain at the specified center distance.
2. The pair provides the required operating ratio.
3. The helix hands and angles are compatible.
4. Both gears fit within the available radial and axial space.
5. The assembled mesh meets the specified backlash and contact requirements.

A proposal that fits the housing but requires a different output speed needs a separate design decision. Likewise, a proposal that preserves the ratio but moves a shaft centerline may require new housing machining.

Neither change should enter a replacement order without explicit approval.

## What should the machining quote cover?

Separate the gear-pair design from the machining of the supporting components. This makes it easier to compare proposals when a conversion requires shaft or housing changes.

[LZZ Precision's CNC machining capabilities](https://www.lzz-cnc.com/capabilities/) include turning shafts and sleeves with shoulders, bores and threads, along with milling and multi-axis machining for custom prototypes and small production runs.

For a helical conversion, those capabilities are relevant to reviewing a revised shaft, a bearing spacer or a housing with updated mounting features. LZZ's [machined shaft and housing examples](https://www.lzz-cnc.com/machined-parts/machining-examples/custom-metal-parts-batch-examples/) also identify fits, datum axes and shoulder locations as considerations for drawing-based machining.

LZZ’s published capabilities do not confirm that it offers gear cutting, tooth finishing or gear inspection. If you need finished gears, verify those services separately with the supplier.

Assign responsibility for each part of the order before accepting the quote.

- **Gear-pair design** — approval of mating compatibility, helix hands, ratio and operating center distance.
- **Shaft and housing machining** — production of the specified bearing seats, shoulders, threads and mounting interfaces.
- **Finished gear teeth** — confirmation of the cutting or finishing process and agreed inspection requirements.
- **Assembly verification** — confirmation of bearing adjustment, axial retention, gear engagement and operating clearance.

A quote for machined blanks or revised shafts should be evaluated against that specific scope. Include finished gears in the purchasing comparison only when the supplier has confirmed the associated operations and acceptance criteria.

## When should you keep the spur gears?

Keep the spur arrangement when the mating gear must remain unchanged, the housing cannot accommodate the proposed pair or the existing assembly cannot react the additional thrust within the permitted redesign scope.

Consider a helical pair when smoother engagement has a practical operating benefit, both mating components can change and the shaft supports can accommodate the resulting loads.

For the hypothetical 100 lbf·ft drive, the critical finding is the additional 218 lbf of nominal thrust at a 20° helix angle. That figure gives the engineering team a specific load to trace through each shaft, bearing and housing.

Before releasing the replacement order, mark the thrust arrows on the assembly drawing, identify the locating support on each shaft and record the bearing review against the proposed gear pair. If any force has no verified support, retain the compatible spur design or revise the assembly before approving the conversion.
