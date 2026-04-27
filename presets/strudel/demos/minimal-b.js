// phaseveil / story demo / minimal-b
// Minimal pulse narrative, with a tense and unstable act 2.

setcps(1.14)

slowcat(
  // Act 1: small shared pattern
  stack(
    s("bd ~ bd ~").gain(1.0),
    s("~ rim ~ rim").gain(0.42).hpf(1700),
    s("hh*8").gain(0.08).hpf(8200),
    note("<c3 ~ eb3 ~>").s("triangle").gain(0.11).lpf(780).release(0.12)
  ),
  // Act 2: same cell, knotted and unstable
  stack(
    s("bd [bd ~] ~ [bd bd]").gain(0.92),
    s("~ rim rim ~").gain(0.36).hpf(1800),
    s("hh*16").gain(0.1).mask("1 0 1 1 0 1 0 1"),
    note("<c3 eb3 c3 g2>").s("triangle").gain(0.1).lpf(900).release(0.09)
  ),
  // Act 3: same material, resolved
  stack(
    s("bd ~ bd [bd ~]").gain(1.0),
    s("~ rim ~ rim").gain(0.5).hpf(1700),
    s("hh*8").gain(0.12).hpf(8000),
    note("<c3 eb3 c3 g2>").s("triangle").gain(0.12).lpf(950).release(0.12)
  )
)
  .slow(2)
  .clip(0.91)
