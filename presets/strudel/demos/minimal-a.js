// phaseveil / story demo / minimal-a
// Minimal pulse narrative, with a sparse and distant act 2.

setcps(1.12)

slowcat(
  // Act 1: small shared pattern
  stack(
    s("bd ~ bd ~").gain(1.0),
    s("~ rim ~ rim").gain(0.44).hpf(1700),
    s("hh*8").gain(0.08).hpf(8200),
    note("<c3 ~ eb3 ~>").s("triangle").gain(0.12).lpf(780).release(0.12)
  ),
  // Act 2: same material separated
  stack(
    s("bd ~ ~ ~").gain(0.62),
    s("~ rim ~ ~").gain(0.18).room(0.18),
    note("<c3 ~ ~ eb3>").s("triangle").gain(0.08).lpf(620).release(0.12)
  ),
  // Act 3: pattern returns in alignment
  stack(
    s("bd ~ bd [bd ~]").gain(1.0),
    s("~ rim ~ rim").gain(0.5).hpf(1700),
    s("hh*8").gain(0.12).hpf(8000),
    note("<c3 eb3 c3 g2>").s("triangle").gain(0.12).lpf(900).release(0.12)
  )
)
  .slow(2)
  .clip(0.9)
