---
title: "Connecting Existing Technology Instead of Replacing It"
slug: "connecting-existing-technology"
date: "2026-12-04"
category: "Technology"
excerpt: "Replacement is sometimes necessary. It is more often a way of skipping the work of integration and definition."
featured: false
status: draft
author: "Akshar Jothi"
sources:
  - "Fowler, Martin. ‘Strangler Fig Application’ (incremental replacement pattern)"
  - "Humble, Molesky, O’Reilly. Lean Enterprise (on changing systems in place)"
---

When a process is painful, “rip and replace” is a tempting sentence. It postpones a harder one: which system already holds the truth, and what would it take to make that truth usable elsewhere?

## Why replacement is over-prescribed

New platforms promise a clean start. They also require data migration, retraining, and a period where both the old and new ways run in parallel. For a small team, that parallel run is the real cost.

Replacement is easier to justify when:

- the vendor is ending support
- the data model cannot express the business
- security or compliance requirements cannot be met
- the current system cannot be integrated at all

Those are specific conditions. “We dislike the interface” is not the same list.

## Integration as the default hypothesis

A cheaper hypothesis is often:

1. Keep the system of record.
2. Define the fields that other teams need.
3. Move those fields through a controlled export, API, or workflow.
4. Put a usable view in front of the people who currently live in spreadsheets.

If that hypothesis fails, you have learned something concrete about why a replacement is required.

This draft does not recommend a vendor and does not describe a completed client migration.
