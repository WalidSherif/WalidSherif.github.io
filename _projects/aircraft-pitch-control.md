---
layout: project
title: Aircraft Pitch System Control
short_title: "Aircraft pitch control"
summary: "In Simulink, our PID controller limited overshoot to 7.5% and settled in 9.25 seconds."
description: "A third-order model of aircraft pitch shows how controller gains affect overshoot, settling time and steady-state error."
image_alt: "The simulated pitch response briefly overshoots the target, then settles at the commanded value."
category: Controls
group: controls
work_type: Team project
date_label: May 2025
order: 11
image: "/img/projects/advanced-control-aircraft.png"
pdf: "/projects/control_project-3.pdf"
tools:
  - MATLAB
  - Simulink
  - Classical Control
  - PID Design
highlights:
  - Developed a third-order transfer-function model for aircraft pitch motion from linearized dynamics.
  - Analyzed open-loop behavior using pole-zero analysis, Routh-Hurwitz criterion, and root locus methods.
  - Designed and tuned a PID controller to satisfy overshoot, settling-time, rise-time, and steady-state requirements.
  - Validated the final control strategy using MATLAB and Simulink simulation.
result: "Designed and tuned a PID controller to improve aircraft pitch response and closed-loop stability."
---

## Testing the controller

The design targets allowed up to 10% overshoot, 2 seconds of rise time and 10 seconds of settling time. In simulation, the tuned controller achieved a **0.413 s rise time**. Settling time was the closest to its limit, with **0.75 s** to spare.

The results describe a step input to the linearized aircraft model.
