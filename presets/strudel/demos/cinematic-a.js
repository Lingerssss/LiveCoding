// phaseveil / story demo / cinematic-a
// Cinematic electronic narrative, with a sparse and floating act 2.

setcps(0.94)

slowcat(
  // Act 1: wonder and approach
  stack(
    s("bd ~ ~ ~").gain(0.78),
    s("~ ~ cp ~").gain(0.28).room(0.24),
    s("hh*8").gain(0.06).mask("1 0 0 0 1 0 0 0").hpf(7800),
    note("<c3 ~ eb3 ~>").s("triangle").gain(0.1).lpf(720).release(0.2),
    note("<[c4,eb4,g4] ~ ~ [bb3,d4,g4]>")
      .s("triangle")
      .gain(0.04)
      .room(0.24)
      .release(0.18)
  ),
  // Act 2: floating distance
  stack(
    s("bd ~ ~ ~").gain(0.44),
    s("hh*8").gain(0.03).mask("1 0 0 0 0 0 0 0").hpf(8200),
    note("<c3 ~ ~ ~>").s("triangle").gain(0.06).lpf(520).release(0.16),
    note("<[c4,eb4,g4] ~ ~ ~>")
      .s("triangle")
      .gain(0.025)
      .room(0.26)
      .release(0.18)
  ),
  // Act 3: grounded arrival
  stack(
    s("bd ~ [bd ~] ~").gain(0.9),
    s("~ cp ~ cp").gain(0.34).room(0.18),
    s("hh*8").gain(0.1).hpf(7600),
    note("<c2 c2 eb2 g2>").s("triangle").gain(0.12).lpf(860).release(0.16),
    note("<[c4,eb4,g4] [bb3,d4,g4] [ab3,c4,eb4] [g3,bb3,d4]>")
      .s("triangle")
      .gain(0.05)
      .room(0.22)
      .release(0.18)
  )
)
  .slow(2)
  .clip(0.88)
