---
title: Robotised production line
order: 5
period: March to April 2026
where: Centrale Lille, France
role: Distributed control logic
tools: [PLC programming, KUKA robots, ABB robots, Supervisory control]
summary: Control logic for a line where five industrial robots work on up to four pallets at once.
problem: Let several pallets move through shared workstations in parallel without blocking or hitting each other.
part: I wrote the distributed logic for four processing loops and a supervisory PLC, including how pallets are allocated and counted.
result: Three KUKA and two ABB robots coordinated, with up to four pallets in progress and no collisions.
demo: line
demoNote: A supervisor sends each pallet to a free station it still needs. Stop a station and the others keep working. The layout is illustrative, not a plan of the real line.
loop:
  caption: How a pallet finds its next station
  forward: [Supervisor, Station PLC, Robot, Pallet]
  feedback: Pallet counters
---

- Developed control logic across four processing loops and a supervisory PLC.
- Coordinated three KUKA and two ABB robots for pick-and-place and assembly.
- Wrote the pallet allocation and counter logic that keeps up to four pallets apart.
