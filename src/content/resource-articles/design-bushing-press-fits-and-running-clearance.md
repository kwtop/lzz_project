---
sourceId: "G21-A2"
category: "technical-guides"
slug: "design-bushing-press-fits-and-running-clearance"
title: "Designing a bushing press fit and checking running clearance"
seoTitle: "Bushing Press Fits, Running Clearance and Bore Finish"
description: "Calculate bushing press fit and installed running clearance separately. See how the sleeve shape, support, bore finish and service temperature affect fit."
published: "2026-12-04"
image: {"id":"g21-a2-cover","src":"/media/brand-photography-20261018/service-stainless-1120.webp","width":1120,"height":1400,"alt":"Illustration of a flanged sleeve with a central bore and mounting holes","caption":"Illustration of a flanged sleeve. The locating diameter, seating face and working bore need separate callouts on the drawing.","origin":"image-reference","srcset":"/media/brand-photography-20261018/service-stainless-480.webp 480w, /media/brand-photography-20261018/service-stainless-800.webp 800w, /media/brand-photography-20261018/service-stainless-1120.webp 1120w"}
sources: ["https://www.igus.com/company/plain-bearings-install-and-quality-test-ca"]
---

A shaft slides through the sleeve on the bench, then binds after the sleeve goes into its housing. The two checks used different conditions. Use the free sleeve OD and housing bore to work out how much interference you will have at assembly. Use the **installed** sleeve bore and shaft OD to work out running clearance.

## Put both fits on the drawing

Interference is the free sleeve OD minus the housing bore. Diametral running clearance is the installed bore minus the shaft OD, measured or specified at the applicable condition. These calculations answer different questions. Pressing a sleeve may change its bore depending on the sleeve wall, material, housing stiffness and fit. The installed bore needs a limit of its own where the running fit matters.

For example, take a finished sleeve OD of 30.026–30.040 mm and a housing bore of 30.000–30.016 mm. With those assumed limits, the diametral interference is **0.010–0.040 mm**. The smallest sleeve and largest housing give 30.026 − 30.016 = 0.010 mm. The other extremes give 30.040 − 30.000 = 0.040 mm.

Now specify an installed bore of 20.020–20.038 mm and a shaft of 19.990–20.002 mm at the same clearance-check condition. The smallest installed bore and largest shaft give 20.020 − 20.002 = 0.018 mm. The largest bore and smallest shaft give 20.038 − 19.990 = 0.048 mm. The diametral clearance is **0.018–0.048 mm**. Those installed bore limits are independent assumptions for the example. Actual sizing depends on the specified materials, geometry, retention and service loads.

## When does a flange earn its space?

A straight sleeve fits well where the housing already provides depth location and the design retains the sleeve in service. A flange can seat against the housing or give a service tool a place to grip. If it also carries thrust, the drawing needs to define that bearing face and its support. A stepped sleeve can locate on one diameter while clearing a counterbore, but its shoulder and corner relief still need space to seat.

Sketch the installation on the same section. Show how the press tool bears on the sleeve and where the lead-in starts. Protect enough working length for the shaft, especially if a large chamfer would remove part of the bearing surface. Specify any lubricant or installation condition that affects the first fit check.

## Measure the bore where the shaft runs

Take readings in the working band, away from the chamfer. A roundness requirement describes the form of a cross-section. If the sleeve is located by its OD, use the drawing’s datum-related requirement to describe where that bore sits relative to the locating surface. Where two sleeves carry the same shaft, inspect their installed relationship on the agreed housing supports. A pair of individually passing sleeves can still bind when their axes are out of line. [Drawing requirements for fits, datums and inspection](/resources/technical-guides/critical-features-cnc-drawing/)

A thin ring can change shape under a chuck or a contact gauge. Define the support and measuring force for a free-state check. If the housing controls the working shape, take the installed reading in that housing or in an agreed fixture that reproduces it. As an example of a defined installed check, igus tests its polymer plain bearings with a pin gauge after pressing them into its specified housing. Agree on the fixture and pass limits for the sleeve on your drawing. [igus installation and quality checks](https://www.igus.com/company/plain-bearings-install-and-quality-test-ca)

## Carry the bore finish into the service check

Give the bore texture, measurement direction and working length. A short guide for a pin might be inspected very differently from a long sleeve carrying a lubricated shaft. Mark oil holes and groove edges that need deburring, and include the selected shaft finish in the acceptance plan when it affects movement or wear. A surface-treatment step goes before the final fit check wherever it can change the bore or OD.

Use the specified temperature and material condition at each measurement. A shaft and housing may warm at different rates, and some polymer sleeves change size with moisture or creep under a sustained load. To review a tight fit, supply the shaft and housing sections, the material grades and the conditions for the free and installed dimensions. Include any required motion or load test so it is priced and recorded with the dimensional checks. [Measurement conditions for machined plastics](/resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/) · [LZZ CNC turning](/capabilities/cnc-turning-service/)
