---
title: Robot navigation with reinforcement learning
order: 4
period: Summer 2025
where: DRDL, Hyderabad, India
role: Research internship
tools: [DQN, PPO, Soft actor-critic, OpenCV, Jetson Nano, NVIDIA JetBot]
summary: A small robot that learned to avoid obstacles in changing, low-visibility surroundings, running on its own computer.
problem: Move a small robot through changing surroundings with poor visibility, without hitting anything.
part: I compared DQN, PPO and SAC, built the training pipeline from reward design to deployment, and ran the chosen policy on a Jetson Nano.
result: Reliable obstacle avoidance and smooth path following, in real time on the robot.
demo: jetbot
demoNote: The robot learns in your browser with tabular Q-learning, from five distance readings and three moves. The real project used deep reinforcement learning on camera images.
loop:
  caption: How the robot learns and drives
  forward: [Camera, Policy, Wheels, Surroundings]
  feedback: New image and reward
---

- Designed the navigation system for an NVIDIA JetBot in dynamic, low-visibility environments.
- Compared DQN, PPO and soft actor-critic, then tuned the models for stable real-time control.
- Built the full pipeline: environment design, data collection, reward shaping, training and on-device deployment.
- Connected the camera through OpenCV and deployed the models on the Jetson Nano.
