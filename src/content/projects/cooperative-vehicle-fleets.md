---
title: Cooperative car fleet
order: 3
period: March to June 2026
where: Centrale Lille, France
role: Research project, graded A+
tools: [MATLAB, LQR, LMI design, YALMIP, SeDuMi, Lyapunov stability, Consensus control]
summary: Controllers that let three autonomous cars follow a path together and hold a triangle, sharing only local information.
problem: Keep several cars in formation along a path when no single car, or central computer, directs them all.
part: I modelled a Renault ZOE from measured data, designed LQR and LMI-based controllers for it, and extended them to a fleet that agrees through its neighbours.
result: Three simulated cars track a trajectory and hold a triangular formation at the same time. The project was graded A+.
demo: fleet
demoNote: Three simplified cars, steered by feedback linearisation. The front car follows the target. The others average what their neighbours report. The research used a six-state model and controllers designed with LMIs.
loop:
  caption: What each car does, many times a second
  forward: [Path, Controller, Car]
  feedback: Own state and neighbours
---

- Built a six-state nonlinear bicycle model of the Renault ZOE from experimental vehicle data.
- Designed state-feedback and LQR controllers for trajectory tracking.
- Designed an LMI-based controller from Lyapunov stability theory, and verified it by eigenvalue analysis.
- Extended it to several vehicles with graph-based communication and consensus.
- Added distance-based and triangular formation control in MATLAB.
