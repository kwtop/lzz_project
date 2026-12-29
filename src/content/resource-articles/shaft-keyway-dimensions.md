---
sourceId: "WB-T222-N1"
category: "technical-guides"
slug: "shaft-keyway-dimensions"
title: "Shaft keyway dimensions for a matching key and hub"
seoTitle: "Shaft Keyway Dimensions for a Parallel Key and Hub"
description: "Size a shaft keyway for an existing hub. A 25 mm shaft example shows how to calculate key projection, top clearance and axial overlap, then measure depth."
published: "2026-12-29"
image: {"src": "/media/cnc-guide-details-20261229/shaft-keyway-dimensions-1200.webp", "width": 1200, "height": 800, "srcset": "/media/cnc-guide-details-20261229/shaft-keyway-dimensions-480.webp 480w, /media/cnc-guide-details-20261229/shaft-keyway-dimensions-840.webp 840w, /media/cnc-guide-details-20261229/shaft-keyway-dimensions-1200.webp 1200w", "alt": "Steel shaft with a milled keyway beside a parallel key with rounded ends", "caption": "The rounded ends of a milled slot leave less straight length for a square-ended key. Match the end profile as well as the width.", "origin": "image-reference", "id": "ajyd6v5-cover"}
sources: ["https://us.misumi-ec.com/pdf/tech/mech/US2010_fa_p3557_3558.pdf#page=1", "https://smarthost.maedler.de/datenblaetter/MAEPEX_english.pdf#page=6", "https://www.asme.org/codes-standards/find-codes-standards/b17-1-keys-keyseats", "https://www.dinmedia.de/en/standard/din-6885-1/346315269", "https://www.lzz-cnc.com/capabilities/cnc-turning-service/"]
---

A shaft keyway can be the right width and still leave the hub stuck halfway along the shaft. Width sets the fit against the sides of the key. Depth determines how far the key projects into the hub. Axial position puts the working length of the key inside the hub once it’s installed.

For example, an 8 × 7 mm parallel key can have a reference shaft groove depth of 4.0 mm and a hub groove depth of 3.3 mm. That leaves 3.0 mm of key projecting above the nominal shaft surface and 0.3 mm of nominal clearance above the key. These values come from the parallel-key table in [MISUMI’s technical reference based on JIS B 1301:1996](https://us.misumi-ec.com/pdf/tech/mech/US2010_fa_p3557_3558.pdf#page=1).

For a replacement shaft, start with the hub you have. Its groove dimensions and specified fit take priority over a generic selection by shaft diameter. Otherwise, even a shaft machined exactly to the drawing may fail to fit the equipment.

Lay the key specification and hub drawing beside a section view of the assembled joint before you release the shaft drawing.

## Start with the key specification and the hub drawing

A parallel key sits partly in the shaft and partly in the hub. Its sides transmit torque between the two components. The relative dimensions of both grooves determine how much of the key engages each component.

In US engineering drawings, the groove in the shaft may be called a *keyseat*, while the internal groove in the hub may be called a *keyway*. Because terminology varies, identify the component explicitly on drawings and inspection reports.

Use the assembly documents to settle these details before you dimension the groove.

| Source | Information to extract | What it determines |
|---|---|---|
| Key specification | Width, height, length, tolerances, end shape and edge chamfers | The envelope that both grooves must accommodate |
| Hub drawing | Finished bore, groove width and depth, usable groove length and entry geometry | Available space for the projecting key |
| Shaft drawing | Finished seating diameter, locating shoulder, available length and adjacent features | Groove depth reference and machining limits |
| Assembly drawing | Installed hub position, spacers, retention features and orientation | Required axial overlap and angular position |
| Design specification | Governing standard, fit, torque duty and assembly requirements | Acceptable clearances and required engagement |

If a purchased coupling includes its own machining instructions, retain them with the component drawing. A general keyway chart cannot resolve every product-specific requirement.

For example, the [MÄDLER MAEPEX coupling instructions](https://smarthost.maedler.de/datenblaetter/MAEPEX_english.pdf#page=6) specify different hub keyway tolerance classes for normal and reversing operation. The instructions also identify keyway positions relative to features on particular hub configurations.

The requirements are specific to that coupling family. When ordering a replacement shaft, give the machinist the exact hub designation and say whether the drive reverses.

## Confirm whether the connection uses inch or metric dimensions

For US equipment, establish the governing standard before converting dimensions or choosing replacement key stock.

[ASME B17.1-1967 (S2023), Keys and Keyseats](https://www.asme.org/codes-standards/find-codes-standards/b17-1-keys-keyseats) covers parallel and taper keys, keyseats and their dimensional relationships to shafts and bores. It provides a reference for inch-series connections.

For metric assemblies, one applicable standard is [DIN 6885-1:2021-11](https://www.dinmedia.de/en/standard/din-6885-1/346315269), which covers deep-pattern parallel keys and keyways. Equipment drawings may also specify a JIS standard or another metric series.

Record the complete designation and applicable edition. A drawing that says only “standard keyway” leaves the supplier to choose among several interpretations.

### Why a close inch conversion can fail

Consider a nominal 5/16-inch square key and an 8 × 7 mm rectangular key.

| Dimension | 5/16-inch square key | 8 × 7 mm parallel key |
|---|---:|---:|
| Nominal width | 7.9375 mm | 8.0000 mm |
| Nominal height | 7.9375 mm | 7.0000 mm |
| Width difference | 0.0625 mm | — |
| Height difference | 0.9375 mm | — |

The widths look similar, especially when measured with ordinary shop calipers. The height difference is almost a millimeter.

Putting the taller key into grooves designed around the shorter key could prevent the hub from sliding into position. A width check alone would miss the problem.

For a replacement assembly with mixed documentation, retain the original design units and establish which dimensions control acceptance. Show converted dimensions as reference values when necessary.

## How to determine shaft keyway width

Start with the specified key width and its upper and lower limits. Then select the shaft groove limits required for the intended fit. Check the hub groove separately because the key can have a different fit in each component.

The tightest and loosest fits occur at opposite ends of the tolerance range.

- **Minimum width clearance** = minimum groove width − maximum key width
- **Maximum width clearance** = maximum groove width − minimum key width

A positive value represents dimensional clearance. A negative value represents interference at that combination of limits.

For example, assume a hypothetical design permits a key width of 7.985–8.000 mm and a shaft groove width of 8.000–8.020 mm.

The minimum width clearance is 8.000 − 8.000 = **0.000 mm**. The maximum is 8.020 − 7.985 = **0.035 mm**.

This combination allows line-to-line contact at one extreme and 0.035 mm of total width clearance at the other. Whether that range is acceptable depends on the fit specified by the designer. These illustrative limits do not represent a recommended standard fit.

Repeat the calculation using the hub groove limits. A key that fits the shaft can still bind in the hub or permit more movement than the assembly allows.

Also check the location of the groove relative to the shaft axis. A correctly sized groove can sit off center, leaving the key misaligned with a centered hub groove when the bore and shaft come together.

When the assembly requires a particular angular relationship to a cross-hole, flat or second keyway, include a clocking reference and an angular tolerance.

## How to calculate keyway depth and key projection

For a conventional parallel-key connection with top clearance, define four dimensions in the assembled cross-section.

- **h** is the overall key height.
- **t₁** is the shaft groove depth measured from the nominal shaft surface at the groove centerline to the floor.
- **t₂** is the hub groove depth measured outward from the nominal bore surface at the groove centerline.
- **C** is the clearance between the top of the seated key and the roof of the hub groove.

The following schematic shows the radial dimensions at the groove centerline. It assumes coincident nominal shaft and bore surfaces and omits corner details.

<figure style="margin:24px 0"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Key projection and top clearance" viewBox="0 0 400 300" style="display:block;width:100%;max-width:540px;height:auto;margin:auto;background:#fcfbf8;border-radius:10px;font-family:Arial,sans-serif"><path d="M30 17H315V151H254V70H92V151H30Z" stroke="#344542" fill="#ced8d6" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><path d="M30 151H92V232H254V151H315V282H30Z" stroke="#344542" fill="#e4e5dd" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><text x="173" y="39" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">HUB MATERIAL</text><text x="173" y="60" fill="#26312f" font-size="14" font-weight="400" text-anchor="middle">Groove roof</text><path d="M92 97H254V232H92Z" stroke="#a44021" fill="#f6dfce" stroke-width="2" stroke-linejoin="round" stroke-dasharray="none"/><text x="173" y="89" fill="#a44021" font-size="15" font-weight="650" text-anchor="middle">Top gap C</text><text x="173" y="138" fill="#a44021" font-size="17" font-weight="650" text-anchor="middle">KEY</text><path d="M16 151H340" stroke="#344542" fill="none" stroke-width="1.1" stroke-linejoin="round" stroke-dasharray="6 4"/><text x="173" y="173" fill="#26312f" font-size="14" font-weight="400" text-anchor="middle">Nominal shaft OD</text><text x="173" y="190" fill="#26312f" font-size="14" font-weight="400" text-anchor="middle">and hub bore</text><text x="173" y="252" fill="#26312f" font-size="14" font-weight="400" text-anchor="middle">Groove floor</text><text x="173" y="273" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">SHAFT MATERIAL</text><path d="M254 70H340" stroke="#a44021" fill="none" stroke-width="1" stroke-linejoin="round" stroke-dasharray="3 4"/><path d="M254 232H340" stroke="#a44021" fill="none" stroke-width="1" stroke-linejoin="round" stroke-dasharray="3 4"/><path d="M334 70h12m-6 0v81m-6 0h12" stroke="#a44021" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-dasharray="none"/><text x="351" y="115.5" fill="#a44021" font-size="17" font-weight="650" text-anchor="start">t₂</text><path d="M334 151h12m-6 0v81m-6 0h12" stroke="#a44021" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-dasharray="none"/><text x="351" y="196.5" fill="#a44021" font-size="17" font-weight="650" text-anchor="start">t₁</text></svg></figure>

With those assumptions, you can calculate how far the key projects and how much space remains above it.

**Key projection above the shaft = h − t₁**

**Top clearance = t₁ + t₂ − h**

If the existing hub depth and key height are fixed, rearrange the second equation to estimate the shaft depth required for a specified nominal clearance.

**Required shaft groove depth = h + C − t₂**

This calculation is a dimensional check. The resulting depth must also satisfy the governing design requirements for key engagement and shaft strength.

### Worked example with a 25 mm shaft

Consider a hypothetical replacement shaft for a metric hub. The designer has confirmed a parallel-key connection and selected the following reference dimensions from the [MISUMI parallel-key and groove table](https://us.misumi-ec.com/pdf/tech/mech/US2010_fa_p3557_3558.pdf#page=1).

| Input | Nominal dimension |
|---|---:|
| Shaft diameter, D | 25 mm |
| Key width, b | 8 mm |
| Key height, h | 7 mm |
| Hub groove depth, t₂ | 3.3 mm |
| Shaft groove depth, t₁ | 4.0 mm |

The seated key projects 7.0 − 4.0 = **3.0 mm** above the shaft.

The hub provides 3.3 mm of nominal space, leaving 3.3 − 3.0 = **0.3 mm of nominal top clearance**.

Working backward from that clearance gives the same shaft groove depth.

**7.0 + 0.3 − 3.3 = 4.0 mm**

Now suppose the replacement hub drawing gives a groove depth of only 2.8 mm. The key and shaft groove stay the same.

The calculated top clearance becomes 4.0 + 2.8 − 7.0 = **−0.2 mm**. At the nominal geometry, the key projects 0.2 mm farther than the hub groove can accommodate.

The assembly should be reviewed before machining. Deepening the shaft groove would reduce key projection and change the available engagement in the hub. The designer needs to confirm whether the new hub is compatible or whether the connection requires redesign.

### Check the tolerance limits before approving the depth

Nominal clearance does not guarantee assembly across a production batch.

For the simplified geometry above, the minimum top clearance occurs with the shallowest permitted shaft groove, the shallowest permitted hub groove and the tallest permitted key.

**Cmin = t₁ minimum + t₂ minimum − h maximum**

The maximum clearance uses the deepest grooves and the shortest key height.

Include the actual shaft-to-bore fit and relative radial position when they materially affect the clearance calculation. Check that the key can seat fully against the groove floor and that its chamfers clear the internal corner radii.

The worked example establishes nominal compatibility only. Production acceptance requires the actual dimensional limits from the approved drawings.

## Locate the keyway from the installed hub position

A key can extend beyond the hub even when the groove is the right length. Without a starting position on the drawing, the machinist has no way to tell where the key needs to engage the hub.

Dimension the groove from the shoulder or another surface that locates the assembly.

Continue the hypothetical 25 mm shaft example with these additional assumptions.

- The locating shoulder establishes axial position zero.
- The installed hub occupies the interval from 2 to 32 mm.
- The hub groove is usable throughout that 30 mm interval.
- A 25 mm square-ended key occupies the interval from 4 to 29 mm.
- The shaft groove provides full-width clearance over that entire key length.

The key has 2 mm of space from its near end to the near hub face and 3 mm at the far end. All 25 mm of its nominal length lies inside the usable hub groove.

<figure style="margin:24px 0"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Axial positions" viewBox="0 0 400 214" style="display:block;width:100%;max-width:540px;height:auto;margin:auto;background:#fcfbf8;border-radius:10px;font-family:Arial,sans-serif"><text x="200" y="30" fill="#26312f" font-size="16" font-weight="650" text-anchor="middle">Distance from shoulder (mm)</text><text x="30" y="64" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">0</text><path d="M30 71V175" stroke="#344542" fill="none" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="none"/><text x="55" y="64" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">2</text><path d="M55 71V111" stroke="#344542" fill="none" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="none"/><text x="80" y="64" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">4</text><path d="M80 71V157" stroke="#a44021" fill="none" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="none"/><text x="336" y="64" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">29</text><path d="M336 71V157" stroke="#a44021" fill="none" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="none"/><text x="367" y="64" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">32</text><path d="M367 71V111" stroke="#344542" fill="none" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="none"/><path d="M55 85H367v31H55Z" stroke="#344542" fill="#ced8d6" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><text x="211.0" y="106" fill="#344542" font-size="16" font-weight="650" text-anchor="middle">Installed hub</text><path d="M80 126H336v31H80Z" stroke="#a44021" fill="#f6dfce" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><text x="208.0" y="147" fill="#a44021" font-size="16" font-weight="650" text-anchor="middle">25 mm key</text><text x="30" y="193" fill="#26312f" font-size="15" font-weight="650" text-anchor="start">Locating shoulder</text></svg></figure>

If a spacer moves the hub 6 mm farther along the shaft, the hub now occupies 8–38 mm. The unchanged key overlaps the hub from 8 to 29 mm, giving **21 mm of geometric overlap**.

The loss of 4 mm may matter even though the key still fits both grooves. Compare the remaining working length with the minimum required by the connection design. The overlap calculation alone cannot establish torque capacity.

For an assembly in which the key can move axially, perform the same check at both permitted key positions.

## Specify end shapes, corner radii and chamfers

A rectangular side view can conceal several features that affect keyway machining and assembly.

### Rounded and square ends

An end mill typically leaves a rounded end in a closed shaft groove. A square-ended key cannot occupy the entire rounded portion at full width.

For an ideal 8 mm wide groove with semicircular ends of 4 mm radius, a 30 mm overall groove length provides 22 mm between the two end-radius tangent lines.

A 25 mm square-ended key therefore cannot sit fully within that straight-sided region. A drawing that specifies only “8 mm wide × 30 mm long” may appear adequate while leaving the end geometry unresolved.

Specify whether the groove is open at the shaft end, closed with radiused ends or made to another defined profile. Identify whether its length is the overall length or the usable straight-sided length. Match the key end form to the available space.

### Key chamfers and groove root radii

The lower longitudinal edges of the key must clear the radii where the groove walls meet the floor. If a groove has a large internal radius and the key has insufficient corner relief, the key can rest on its edges and sit higher than the depth calculation predicts.

Show the permitted root radius and the key edge chamfer or radius. The [MISUMI technical drawing](https://us.misumi-ec.com/pdf/tech/mech/US2010_fa_p3557_3558.pdf#page=1) identifies these as separate features.

Check the hub entrance chamfer as well. It can help guide assembly, but any portion that removes the working sidewall reduces the length available for full flank contact.

## How to measure shaft keyway depth

A depth reading depends on where the measuring instrument establishes its reference. The curved shaft surface makes this especially important.

One practical drawing convention is to specify a dimension from the opposite outside surface of the shaft to the groove floor. For a centered groove with a flat floor perpendicular to the measurement direction, call this dimension **M**.

<figure style="margin:24px 0"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Keyway depth measurement" viewBox="0 0 400 327" style="display:block;width:100%;max-width:540px;height:auto;margin:auto;background:#fcfbf8;border-radius:10px;font-family:Arial,sans-serif"><text x="200" y="28" fill="#26312f" font-size="16" font-weight="650" text-anchor="middle">Nominal shaft crown</text><path d="M110 64 A100 100 0 1 0 190 64 V101 H110 Z" stroke="#344542" fill="#ced8d6" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="none"/><path d="M110 64 A100 100 0 0 1 190 64" stroke="#344542" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="4 4"/><path d="M150 56H303M110 101H303M150 256H303" stroke="#a44021" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="5 4"/><path d="M110 101H190" stroke="#a44021" fill="none" stroke-width="3" stroke-linejoin="round" stroke-dasharray="none"/><path d="M297 56h12m-6 0v45m-6 0h12" stroke="#a44021" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-dasharray="none"/><text x="314" y="83.5" fill="#a44021" font-size="17" font-weight="650" text-anchor="start">t₁</text><path d="M297 101h12m-6 0v155m-6 0h12" stroke="#a44021" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-dasharray="none"/><text x="314" y="183.5" fill="#a44021" font-size="17" font-weight="650" text-anchor="start">M</text><text x="150" y="122" fill="#a44021" font-size="14" font-weight="650" text-anchor="middle">Groove floor</text><path d="M140 156H160M150 146V166" stroke="#344542" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-dasharray="none"/><text x="150" y="188" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">Shaft axis</text><text x="200" y="279" fill="#26312f" font-size="15" font-weight="400" text-anchor="middle">Opposite OD tangent</text><text x="200" y="310" fill="#a44021" font-size="18" font-weight="650" text-anchor="middle">D = M + t₁</text></svg></figure>

For the hypothetical 25 mm shaft with a 4.0 mm groove depth, the nominal opposite-surface measurement is **25.0 − 4.0 = 21.0 mm**.

If the drawing controls radial depth, use the actual local shaft diameter and the measured opposite-surface dimension to calculate depth under the stated geometric assumptions. If the drawing directly controls M, evaluate that dimension against its own specified limits.

If you rest a flat depth gauge across the edges of the groove, you’re measuring from a chord of the shaft. The theoretical crown sits higher. Agree on the reference and any correction before comparing your reading with the supplier’s.

For receiving inspection, record groove width, floor depth, axial location and end geometry. Check several positions along the usable groove where variation could affect assembly. A trial fit with the specified key can reveal binding or incomplete seating, while dimensional records establish which features meet the drawing.

## What to include in a shaft keyway machining RFQ

[LZZ Precision’s CNC turning service](https://www.lzz-cnc.com/capabilities/cnc-turning-service/) covers shafts and secondary milling features such as slots, flats and cross-holes. For a keyed shaft, providing the turned dimensions and groove requirements together lets the supplier review how the milling operation will reference the finished shaft and locating shoulder.

Include these items in the quotation package.

- A revision-controlled shaft drawing with the finished seating diameter and locating shoulder.
- The mating key designation, dimensions, tolerances, end form and chamfer requirements.
- The hub drawing or an approved interface detail with bore and groove limits.
- The shaft groove width, depth convention, axial limits and any clocking requirement.
- A detail view of the groove ends, root radii, entry features and adjacent shoulders.
- The material, heat treatment, finish and dimensional requirements after finishing.
- Required inspection dimensions, sampling quantities and reporting format.

Compare the drawing and inspection plan with the assembled section before accepting a quote. Will the widest permitted key fit both grooves as intended? Does the tallest seated key leave the specified top clearance? Is the shortest usable overlap enough for the design?

If a missing dimension leaves any of those questions open, put it on the drawing before the shaft goes to machining.
