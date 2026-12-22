---
title: Autonomous underwater vehicle
order: 1
period: July 2024 to 2025
where: AUVMEC, Mahindra University
role: Vice head and control systems lead
tools: [Feedback linearisation, PID, Extended Kalman filter, NVIDIA Jetson, Stereo vision, Hardware-in-the-loop testing]
summary: The control, state estimation and electronics for a student-built vehicle that placed 6th of 45+ teams in Singapore.
problem: Hold depth and heading in moving water, where there is no GPS and position estimates drift.
part: I led control. I built the nonlinear model, the feedback-linearising and PID controllers, and the Kalman filter that fuses IMU, barometer, echosounder and stereo vision.
result: 6th of 45+ teams at the Singapore AUV Challenge 2025, the fastest first round among Indian teams, and a peer-reviewed paper at RoboVis 2026.
demo: auv
demoNote: A one-dimensional vehicle with drag, a little buoyancy and a slow current. A PID controller with a thrust limit holds its depth. The real vehicle also controlled surge and attitude.
loop:
  caption: How the vehicle holds its depth
  forward: [Target depth, Controller, Thrusters, Vehicle]
  feedback: Sensors and Kalman filter
links:
  - { label: Paper on the RoboVis site, url: 'https://www.insticc.org/node/TechnicalProgram/robovis/2026/presentationDetails/144085' }
---

- Developed the nonlinear dynamic model, then depth and surge controllers using feedback linearisation and PID.
- Designed and deployed the extended Kalman filter, which cut localisation drift significantly.
- Built the real-time layer between sensor feedback and thrusters, for depth, velocity and attitude.
- Designed large parts of the electrical system, including the sensor and actuator interfaces.
- Programmed the microcontrollers and tested the loops with hardware in the loop.
- Helped integrate the NVIDIA Jetson and the computer-vision pipeline.
