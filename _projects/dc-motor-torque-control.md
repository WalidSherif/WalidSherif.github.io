---
layout: project
title: DC Motor Torque Control
short_title: "Torque control for a shunt DC motor"
summary: "At a given speed, reducing armature voltage shifts the torque curve downward without changing its slope."
description: "The MATLAB model compares three ways to control torque in a shunt motor by adjusting field resistance, armature voltage or armature resistance."
image_alt: "Four parallel torque–speed curves show progressively lower torque as armature voltage falls from 220 V to 88 V."
category: Controls / Machines
group: power-elec
work_type: Team project
date_label: May 2025
order: 12
image: "/img/projects/dc-motor-torque-control.png"
pdf: "/projects/DC_motor_with_torque_control-4.pdf"
tools:
  - MATLAB
  - Electric Machines
  - Torque-Speed Analysis
highlights:
  - Modeled the electrical and mechanical dynamics of a shunt DC motor from torque and back-EMF relationships.
  - Compared field-resistance control, armature-voltage control, and armature-resistance control strategies.
  - Generated torque-speed plots to study how parameter changes affect operating behavior.
  - Summarized trade-offs in performance, losses, and controllability across the tested methods.
result: "Compared three DC-motor torque-control methods and evaluated their torque-speed performance trade-offs."
---

## Choosing a control method

Our MATLAB comparison showed that lowering armature voltage shifted the torque–speed curve while keeping its slope. This gave the most efficient of the three tested methods below rated speed.

Adding armature resistance dissipated power in the external resistor. Weakening the field allowed operation above rated speed at the cost of available torque.
