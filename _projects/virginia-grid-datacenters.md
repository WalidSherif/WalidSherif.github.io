---
layout: project
title: "AC-Constrained Data-Center Siting: A Synthetic Virginia Study"
short_title: "Data-center siting in Virginia"
summary: "Our team verified a 719.55 MW placement on both a regional model and the full 70,000-bus synthetic grid."
description: "With Tarek Hany and Dr. Alaa Selim, I studied where data centers could connect to a synthetic Virginia grid without exceeding voltage or thermal limits."
category: Power Systems Research
group: power
date_label: "2026 · Manuscript submitted to IEEE PESGM 2027"
order: 1
result: "719.55 MW satisfies modeled intact-system limits on both the regional and full synthetic networks."
tools:
  - Python
  - pandapower
  - HiGHS
  - MATPOWER-format network cases
  - Sparse Newton power-flow solver
highlights:
  - "Extracts a 10,405-bus regional model from a 70,000-bus synthetic Eastern Interconnection, retaining physical network elements around Virginia."
  - "Represents the omitted network with boundary injections that respond to both the size and connection location of added loads."
  - "Combines sensitivity-based mixed-integer linear programming with iterative AC checks and placement corrections."
  - "Achieves 99.3% hosting-capacity accuracy in the main comparison and approximately eightfold faster individual AC power-flow evaluations."
  - "County-level siting flexibility raises the full-network hosting limit from 572.8 to 727.0 MW, a 26.9% increase."
---

## Submitted Manuscript

**AC-Constrained Data-Center Siting Using Load-Dependent Regional Network Models: A Synthetic Virginia Study**

**Authors:** Tarek Hany, Walid Sherif, and Alaa Selim.

**Status:** Submitted to the **2027 IEEE Power & Energy Society General Meeting (PESGM)**.

A data center can put pressure on equipment far from its connection point. In our study, voltage at a 345 kV bus near Roanoke set the main limit. We wanted to know whether a smaller regional model could capture effects like this while making the search faster.

## 1. Network Preparation and Regional Modeling

The study uses the 70,000-bus Eastern portion of the synthetic ACTIVSg82k case. A study area of 2,134 Virginia buses and a 14-hop buffer produce a regional network containing **10,405 buses and 13,895 branches**.

The regional case retains the physical network inside the buffer. The omitted interconnection is represented by active- and reactive-power boundary injections that depend on the size and location of each added load. These responses are derived from the **AC power-flow Jacobian** at a solved full-network operating point, including the assumed generator pickup response.

County-level data-center capacities from the DOE Speed to Power viewer, based on Baxtel data, provide requests from **23 counties and cities**. The formulation considers **437 candidate connection buses** at 138 and 345 kV, subject to eligibility and county-location restrictions. Each accepted county request must be served in full.

## 2. Mixed-Integer Optimization with AC Feedback

A **sensitivity-based mixed-integer linear program (MILP)** selects requests and allocates their demand among eligible buses. Finite-difference approximations represent voltage and branch-flow responses around a current placement.

Candidate solutions are evaluated using AC power flow. Violations provide correction information for subsequent mixed-integer solves, while feasible candidates update the best-known placement. A bounded local search tests request swaps around that solution.

The main workflow uses **HiGHS** for mixed-integer optimization and **pandapower** for regional AC power flow. Network cases use the MATPOWER format. Full-network checks and the tangent-model benchmark use a sparse Newton solver with reactive-limit handling.

## 3. Validation and Main Findings

The main placement accepts **719.55 MW across eight counties and cities** and satisfies the modeled intact-system limits on both the regional and full networks.

- **Model fidelity:** the regional model reproduces full-network hosting capacity with **99.3% accuracy** in the main comparison, versus **56.9%** with fixed boundary flows.
- **Computational efficiency:** a representative AC power-flow evaluation takes **0.30 s** regionally versus **2.44 s** on the full network, approximately an eightfold speedup.
- **Siting flexibility:** when both connection patterns are scaled to their first full-network constraint, the fixed current-site pattern reaches **572.8 MW**, while county-flexible siting reaches **727.0 MW**, an increase of **154.2 MW (26.9%)**. These scaled hosting limits are distinct from the accepted whole-request placement.
- **Binding constraint:** voltage at a distant **345-kV bus near Roanoke** limits the main placement, demonstrating why local connection decisions require network-wide assessment.

The first mixed-integer candidate proposes 797.2 MW but fails the AC check. Iterative feedback yields the accepted 719.55 MW solution. A 730.05 MW tangent-model result provides a numerical comparison; it is **not a certified global upper bound**, and the difference does not establish an optimality gap.

## Additional Experiments

A separate regional-model experiment allows generator voltage settings and reactive outputs to vary. Under statewide siting with shared buses, it places 6,280.65 MW across 15 requests, with a conic-relaxation bound of 7,486.77 MW. These results use different controls and connection rules, have not been checked on the full interconnection, and are not directly comparable with the main 719.55 MW result.

A separate screen examines 10,326 single-branch outages. Its findings show that intact-system boundary sensitivities do not reproduce every outage condition accurately. N-1 constraints are not imposed in the main siting optimization.

## Interpretation and Scope

This is a study of spare capacity at a **synthetic operating point**, not a measurement of actual available interconnection capacity in Virginia. The main case does not include N-1 security or per-substation connection caps. The algorithm finds AC-feasible placements without claiming global optimality.

The study demonstrates how regional network models can accelerate repeated AC evaluations while retaining the external system's response to new loads. It also quantifies the value of county-level siting flexibility and identifies constraints far from the proposed connections.
