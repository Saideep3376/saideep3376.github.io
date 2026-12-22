---
title: Precision dispenser
order: 2
period: November 2024
where: Hyderabad, India
role: Hardware, firmware and control
tools: [Raspberry Pi Pico, MicroPython, HX711 load cell, Peristaltic pump, OLED display]
summary: A small machine that pours an exact weight of liquid by weighing it as it pours.
problem: Pour an exact amount of liquid with a pump whose flow is never quite the same twice.
part: I designed the closed loop between a peristaltic pump and a load cell, and wrote the MicroPython firmware on a Raspberry Pi Pico.
result: Accurate to ±0.5 g over more than 50 test cycles.
demo: dispenser
demoNote: The pump's flow rate is off by a random amount on every pour. With the scale in the loop, the pump slows as the weight nears the target. Without it, the pump simply runs for a fixed time.
loop:
  caption: How the dispenser knows when to stop
  forward: [Target weight, Pi Pico, Pump, Container]
  feedback: Load cell
links:
  - { label: Source code on GitHub, url: 'https://github.com/Saideep3376/Precision-Dispensing-and-Segregation-System' }
---

- Designed and integrated the dispensing system around a peristaltic pump and an HX711 load cell.
- Refined the control loop in MicroPython until the flow was repeatable.
- Added a small OLED screen that shows live performance, used to judge stability and precision.
