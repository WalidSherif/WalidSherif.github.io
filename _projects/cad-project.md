---
layout: project
title: HAWT Blade CFD, One-Way FSI, and Modal Analysis
short_title: "Wind turbine blade vibration"
summary: "At 400 rpm, our model put the first blade mode at 28.2 Hz, above the 20 Hz blade-passing frequency."
description: "How much does a wind turbine blade bend under aerodynamic loads, and could the rotor excite a resonance? This study combines flow, structural and vibration analyses in ANSYS."
image_alt: "Velocity contours and vectors show speeds increasing from the roots to the tips of the three turbine blades."
category: Mechanical / CFD
group: mechanical
work_type: Team project
date_label: January 2026
order: 2
image: "/img/projects/cad-project.png"
pdf: "/projects/CAD_Project%20%285%29.pdf"
tools:
  - ANSYS Fluent
  - ANSYS Workbench
  - QBLADE
  - FEA
highlights:
  - Developed an integrated CAE workflow covering aerodynamic analysis, one-way fluid-structure interaction, and resonance assessment.
  - Performed 3D steady CFD on a NACA 2424 blade using a rotating-domain setup and the k-ω SST turbulence model.
  - Mapped aerodynamic pressure loads into the structural model to evaluate deformation and stress response.
  - Conducted modal analysis and compared natural frequencies with operating conditions to assess resonance risk.
result: "Built an integrated CFD, one-way FSI, and modal-analysis workflow for a NACA 2424 wind-turbine blade."
---

## How close was the rotor to resonance?

We transferred air pressure from a flow simulation to a structural model of a NACA 2424 blade. At 400 rpm the rotor turns 6.67 times per second. With three blades, that gives a blade-passing frequency of 20 Hz.

The first natural frequency of the loaded blade was 28.2 Hz. The fourth harmonic of rotation, at about 26.7 Hz, sits much closer. That makes higher harmonics worth checking under turbulent or uneven inflow.
