---
title: Distributed Cooperative Control of Autonomous Vehicle Fleets
summary: From a six-state nonlinear model of a Renault ZOE to LMI-based controllers and consensus-driven formation control for a three-vehicle fleet.
period: Mar 2026 – Jun 2026
date: 2026-06-01
context: Research project, Centrale Lille
category: Control
tags: [LQR, LMI, Lyapunov Stability, Consensus, Formation Control, MATLAB, YALMIP]
featured: true
highlights:
  - Research project graded A+
  - 3-vehicle formation control
cover:
  alt: Simulated trajectories of the three-vehicle formation
  caption: Figure coming soon
gallery: []
links: []
---

## Overview

A research project on how a fleet of autonomous cars can track trajectories together while holding a formation, using only local information and communication between neighbours.

## What I did

- Built a **six-state nonlinear bicycle model** of a Renault ZOE from experimental vehicle data, and designed **state-feedback and LQR** controllers for trajectory tracking.
- Designed an **LMI-based state-feedback controller** grounded in Lyapunov stability theory using YALMIP and SeDuMi, and verified closed-loop stability through eigenvalue analysis.
- Extended the controller to a **distributed multi-vehicle framework** using graph-theoretic communication, consensus-based coordination and local state information.
- Implemented **distance-based and triangular formation control** for three vehicles, achieving simultaneous trajectory tracking and formation keeping in MATLAB simulation.
