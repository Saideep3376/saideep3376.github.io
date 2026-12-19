---
title: RL-Based Autonomous Navigation on NVIDIA JetBot
summary: Deep reinforcement learning navigation for a JetBot that avoids obstacles in dynamic, low-visibility environments, running in real time on a Jetson Nano.
period: Jun 2025 – Aug 2025
date: 2025-08-01
context: Defence Research & Development Laboratory (DRDL), Hyderabad
role: Research intern
category: AI
tags: [Reinforcement Learning, PPO, SAC, DQN, OpenCV, Jetson Nano]
featured: true
highlights:
  - DQN vs PPO vs SAC on embedded hardware
  - Real-time on Jetson Nano
cover:
  alt: NVIDIA JetBot navigating an obstacle course
  caption: Photo coming soon
gallery:
  - alt: Obstacle-avoidance run video
    type: video
links: []
---

## Overview

Project title at DRDL: *Development of Autonomous Robotics using Deep Reinforcement Learning on JetBot*. The goal was a navigation system that keeps a small robot moving safely, without collisions, in environments that change and where visibility is poor.

## What I did

- Designed and implemented a **reinforcement-learning navigation system** for an NVIDIA JetBot operating in dynamic, low-visibility environments.
- Explored and compared **DQN, PPO and Soft Actor-Critic (SAC)**, then selected and tuned models for stable real-time control on embedded hardware.
- Engineered the **end-to-end pipeline**: environment design, data collection, reward shaping, policy optimisation, training and on-device deployment.
- Integrated camera input with **OpenCV** and deployed the deep-learning models on a **Jetson Nano**, achieving robust obstacle avoidance and smooth path following.
