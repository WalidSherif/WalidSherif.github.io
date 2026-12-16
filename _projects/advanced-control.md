---
layout: project
title: Motor Speed Controller with Integral Action
short_title: "Real-time DC motor speed control"
summary: "Our Arduino controller tracked repeated changes between rest and about 130 rpm on a real DC motor."
description: "An Arduino controller uses encoder feedback and integral action to hold the target speed. Its design builds on a motor model fitted to experimental data."
image_alt: "Measured motor speed rises to about 130 rpm and returns to rest in three consecutive test cycles."
category: Controls
group: controls
work_type: Team project
date_label: 2025–2026
order: 6
image: "/img/projects/motor-speed-control.png"
pdf: "/projects/Adv_Control_Project_Report%20%281%29.pdf"
tools:
  - MATLAB
  - Simulink Connected I/O
  - Arduino
  - System Identification
highlights:
  - Identified a first-order motor model from experimental input-output data using MATLAB System Identification Toolbox.
  - Designed a state-feedback controller with integral action to improve tracking and eliminate steady-state error.
  - Implemented the controller in real time using Arduino, encoder feedback, H-bridge actuation, and Simulink Connected I/O.
  - Evaluated closed-loop behavior experimentally and discussed actuator saturation and anti-windup considerations.
result: "Achieved stable closed-loop motor-speed tracking through identified modeling, state feedback, and integral action."
---

## What happened on the bench

The encoder signal showed ripple from sampling and quantization. Filtering the measured speed gave the controller a cleaner feedback signal. We used a first-order model fitted to the motor to choose the feedback and integral gains.

One test exposed a limit of the controller. When the actuator saturated, the integral term kept building up and the motor stayed near full speed. The report examines ways to prevent that buildup.
