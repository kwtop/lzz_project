---
sourceId: "G06-A2"
category: "technical-guides"
slug: "low-volume-cnc-batch-repeatability"
title: "How to keep repeat CNC batches dimensionally consistent"
seoTitle: "CNC Batch Repeatability, Inspection and Traceability"
description: "Keep low-volume CNC batches consistent through fixture and tool changes. Define in-process readings, lot traceability, matched sets and repeat-order approval."
published: "2026-12-06"
image: {"id":"g06-a2-cover","src":"/media/source-details/metal-turned-batch-1200.webp","srcset":"/media/source-details/metal-turned-batch-480.webp 480w, /media/source-details/metal-turned-batch-800.webp 800w, /media/source-details/metal-turned-batch-1200.webp 1080w","width":1080,"height":1440,"alt":"Row of repeated stepped turned parts on a light work surface","caption":"Turned-part batch from the LZZ photo archive. Part and lot IDs on an order tie the inspection record to the pieces shipped.","origin":"original-photo"}
sources: ["https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc21.htm"]
---

The first bearing seat passes. Halfway through the run, the same diameter is close to its upper limit. If both readings came from the same reference, support and measuring point, the shop can look for a change in the process. When those details are missing, it first has to discover whether the part moved or the measurement did. Define how to compare readings before starting a repeat batch.

## Use readings that can explain a change

A first article establishes the setup and measurement basis for that run. Choose a few features that would reveal a change while there is still time to respond. A bore can drift with tool wear. A cross hole may shift after a fixture is moved. A finished seat may change after treatment. Record the feature, part ID, order of manufacture and the condition in which each measurement was taken.

An inspection plan might use an early, middle and late reading on a sensitive diameter, with an extra reading after a tool or fixture change. Choose the timing and response for the actual risk. If a reading crosses a stated limit, the plan should identify which parts to hold and who decides their disposition. On a small batch, repeated measurements help find a trend. Accepting the finished lot under a sampling plan is a separate decision about that lot. [NIST on acceptance sampling](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc21.htm) · [LZZ factory and inspection](https://www.lzz-cnc.com/factory/)

## Keep the material and finish traceable through packing

Two bars can carry different material lots and leave identical parts on the bench. If they are cut and packed together, the stock certificate is only useful when you can still identify which pieces it covers. Agree on lot separation, labels or another traceable identification method. For parts that go out for treatment, carry the incoming part ID and the treatment lot back onto the inspection and packing records.

If pins and bores are accepted as matched sets, give each set a usable ID. Show on the drawing or packing list which pieces ship together, and protect working faces from contact in transit. When any accepted pin must fit any accepted bore, set interchangeable finished limits and build the inspection plan around those limits. [Material and finish requirements](/resources/technical-guides/material-and-finish-checklist/) · [Packing machined parts for shipment](/resources/ordering/custom-cnc-parts-shipping-checklist/)

## Decide which changes reopen the first-article approval

A new drawing revision, stock form, finishing route or locating fixture can change a feature even when the drawing number stays the same. On reorders, put the approved version and any permitted changes on the job. If a different finisher is proposed for a coated bore, decide which final sizes and surfaces need reinspection before releasing the lot. Keep the actual change and the affected results with the approval. [First-article approval guide](/resources/ordering/machined-prototype-approval-checklist/)

## When a repeat part is ready to move to molding

For a plastic part with a stable design and enough repeat demand, compare machining with molding on the same accepted geometry and usable quantity. In an illustrative quote, machining costs USD 400 in setup and USD 28 per piece. Molding costs USD 12,000 in tooling and USD 4.80 per piece. The USD 11,600 fixed-cost difference divided by USD 23.20 per piece gives a break-even point of 500 pieces. At 100 pieces, the two totals are USD 3,200 and USD 12,480.

That comparison assumes equivalent acceptable output and excludes trials, secondary machining, shipping and taxes. The molded design may need different corners, draft or gate and ejector positions. If material form or assembly behavior changes, budget for the affected fit and service checks. While volumes or design revisions are still moving, machining a controlled small batch gives you a way to retain the inspection history across releases. [Pilot batches and repeat orders](/resources/ordering/prototype-vs-small-batch-cnc/) · [LZZ low-volume production](/capabilities/low-volume-production/)
