// phaseveil / hydra / pulse-reactive
// Paste into https://hydra.ojack.xyz/ for a simple pulsing visual bed.

osc(12, 0.04, 1.1)
  .color(0.15, 0.45, 0.95)
  .rotate(0, 0.02)
  .modulate(
    noise(4, 0.08)
      .contrast(1.2),
    0.12
  )
  .add(
    shape(4, 0.3, 0.01)
      .repeat(2, 2)
      .scrollX(0.05, 0.01)
      .scrollY(-0.03, 0.01)
      .color(0.9, 0.2, 0.5),
    0.2
  )
  .out()

render(o0)
