---
title: Autonomous Underwater Vehicle (AUV)
summary: Vice Head and control-systems lead for a competition AUV. Nonlinear modelling, feedback-linearising control, EKF sensor fusion and the embedded electronics underneath.
period: Jul 2024 – Jun 2025
date: 2025-06-01
context: AUVMEC, Mahindra University AUV team
role: Vice Head & Control Systems Lead
category: Robotics
tags: [Feedback Linearisation, PID, EKF, Embedded C, NVIDIA Jetson, Stereo Vision, HIL Testing]
featured: true
highlights:
  - 6th of 45+ teams at SAUVC 2025
  - Fastest Round 1 among Indian teams
  - Paper at RoboVis 2026 (Springer CCIS)
cover:
  alt: The AUV during pool testing
  caption: Photo coming soon
gallery:
  - alt: AUV electrical system and thruster layout
  - alt: The team at SAUVC 2025, Singapore
  - alt: Underwater run video
    type: video
links: []
---

## Overview

An autonomous underwater vehicle built by a student team at Mahindra University and taken to the **Singapore AUV Challenge (SAUVC) 2025**, where we placed **6th among 45+ international teams** and posted the **fastest Round 1 run of any Indian team**. The design and control work was written up as a peer-reviewed paper, *Comprehensive Design and High Performance Control of an Autonomous Underwater Vehicle*, presented at **RoboVis 2026** in Marbella, Spain.

## What I did

- **Architected the control framework** as Vice Head and control-systems lead, guiding the team's control, estimation and system integration.
- Developed a **nonlinear dynamic model** of the AUV and implemented **feedback linearisation and PID** control (including depth and surge controllers) for stable motion under hydrodynamic disturbances.
- Designed and deployed an **Extended Kalman Filter** fusing IMU, barometer, echosounder and stereo-vision data, significantly reducing localisation drift.
- Built the **real-time control and actuation** layer, closing the loop between sensor feedback and the thruster system for depth, velocity and attitude control.
- Designed and integrated large parts of the **electrical system**: sensor and actuator interfaces, embedded electronics, and the hardware connecting sensing and control subsystems.
- Programmed and interfaced the **microcontrollers** for real-time control loops, signal acquisition and **hardware-in-the-loop testing**, bridging embedded hardware with the control algorithms.
- Contributed to the **onboard compute stack**, helping integrate the NVIDIA Jetson and the computer-vision pipeline used for perception and autonomous decisions.
