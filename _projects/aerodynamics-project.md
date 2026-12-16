---
layout: project
title: Joukowski Airfoil Flow Simulation and Analysis
short_title: "Flow over a Joukowski airfoil"
summary: "I modeled airflow at 125 m/s in MATLAB and tracked how the angle of attack changed lift and pitching moment."
description: "How does a curved airfoil redirect the flow around it? A potential flow model links the pressure distribution on a 1.25 m airfoil to its lift and pitching moment."
image_alt: "At a 6° angle of attack, streamlines crowd above the leading edge, where the velocity map shows the fastest flow."
category: Mechanical / CFD
group: mechanical
work_type: Individual project
date_label: January 2026
order: 9
image: "/img/projects/aerodynamics-airfoil.png"
result: "Modeled subsonic aerodynamic flow at 125 m/s over a 1.25 m chord Joukowski airfoil."
pdf: "/projects/aerodynamics_project_2.pdf%282%29.pdf"
tools:
  - MATLAB
  - Potential Flow Modeling
  - Aerodynamics
highlights:
  - Generated a Joukowski airfoil with 11 percent thickness ratio and 4.25 percent camber ratio.
  - Simulated high-speed subsonic flow at 125 m/s over a 1.25 m chord airfoil.
  - Evaluated streamline behavior, velocity contours, pressure coefficient distribution, and aerodynamic coefficients.
  - Presented numerical and visual interpretation of lift and moment trends versus angle of attack.
---

## From a circle to an airfoil

I used the Joukowski transformation to generate a 1.25 m airfoil with 11% thickness and 4.25% camber. I then calculated streamlines and surface pressure at different angles of attack.

The flow plot shows how the streamlines bunch together above the leading edge. Integrating the pressure over the surface relates this local change in speed to the overall lift and pitching moment.
