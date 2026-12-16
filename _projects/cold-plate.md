---
layout: project
title: Cold Plate Thermal Management Design Study
short_title: "Liquid cooling for power electronics"
summary: "Our preliminary simulations ranked a hybrid pin-fin and channel design first among ten options for a 350 W heat load."
description: "The challenge was to cool power electronics without adding excess weight or making coolant harder to pump. We used Python to screen ten designs before investigating the cooling geometry in COMSOL."
image_alt: "Temperature maps show cooler surfaces and lower peak temperatures for both optimized cold plates."
category: Mechanical / CFD
group: mechanical
work_type: Team project
date_label: May 2025
order: 5
image: "/img/projects/cold-plate.png"
pdf: "/projects/cold_plate.pdf"
tools:
  - COMSOL Multiphysics
  - Python
  - Thermal Analysis
  - Design Trade-off Study
highlights:
  - Designed and evaluated an additively manufactured cold plate intended to dissipate 350 W under forced liquid cooling.
  - Compared ten fin and channel concepts using thermal resistance, pressure drop, mass, and a weighted figure of merit.
  - Built a structured workflow combining analytical heat-transfer models with simulation-based comparison.
  - Identified the best-performing concept and documented design assumptions, constraints, and comparison results.
result: "Compared 10 candidate concepts and selected the best-performing cold-plate design for 350 W thermal management."
---

## Why the coolest design came second

Microchannels had the lowest simulated thermal resistance, but they required a pressure drop of **6.01 kPa**. The hybrid design needed **3.50 kPa** and used about **20 g less material**.

We gave thermal resistance 40% of the score, pressure drop 30% and mass 30%. The hybrid layout ranked first on that combined measure. These values come from the preliminary design comparison.
