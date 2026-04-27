// phaseveil / story demo / cinematic-b
// Cinematic electronic narrative, with a tense and suspended act 2.

setcps(0.96)

slowcat(
  // Act 1: wonder and approach
  stack(
    s("bd ~ ~ ~").gain(0.8),
    s("~ ~ cp ~").gain(0.3).room(0.24),
    s("hh*8").gain(0.06).mask("1 0 0 0 1 0 0 0").hpf(7800),
    note("<c3 ~ eb3 ~>").s("triangle").gain(0.1).lpf(740).release(0.2),
    note("<[c4,eb4,g4] ~ ~ [bb3,d4,g4]>")
      .s("triangle")
      .gain(0.04)
      .room(0.22)
      .release(0.18)
  ),
  // Act 2: suspended tension
  stack(
    s("bd ~ [bd ~] bd").gain(0.8),
    s("~ cp cp ~").gain(0.34).room(0.32),
    s("hh*16").gain(0.1).mask("1 0 0 1 0 1 0 1"),
    note("<c2 eb2 g2 d3>").s("triangle").gain(0.1).lpf(900).release(0.1),
    note("<g4 bb4 d5 eb5>")
      .s("triangle")
      .gain(0.035)
      .lpf(1800)
      .release(0.12)
  ),
  // Act 3: arrival and calm grounding
  stack(
    s("bd ~ [bd ~] ~").gain(0.92),
    s("~ cp ~ cp").gain(0.36).room(0.16),
    s("hh*8").gain(0.1).hpf(7600),
    note("<c2 c2 eb2 g2>").s("triangle").gain(0.12).lpf(900).release(0.16),
    note("<[c4,eb4,g4] [bb3,d4,g4] [ab3,c4,eb4] [g3,bb3,d4]>")
      .s("triangle")
      .gain(0.05)
      .room(0.22)
      .release(0.18)
  )
)
  .slow(2)
  .clip(0.89)
