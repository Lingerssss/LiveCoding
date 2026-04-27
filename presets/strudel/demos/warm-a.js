// phaseveil / story demo / warm-a
// Warm electronic narrative, with a sparse and distant act 2.

setcps(1.06)

slowcat(
  // Act 1: training camp, shared pulse
  stack(
    s("bd ~ [bd bd] ~").gain(1.0),
    s("~ cp ~ cp").gain(0.72).room(0.12),
    s("hh*8").gain(0.24).hpf(7000),
    note("<c3 ~ eb3 ~>").s("triangle").gain(0.16).lpf(850).release(0.14),
    note("<[c4,eb4,g4] ~ [bb3,d4,g4] ~>")
      .s("triangle")
      .gain(0.05)
      .room(0.18)
      .release(0.16)
  ),
  // Act 2: distance as space
  stack(
    s("bd ~ ~ ~").gain(0.7),
    s("~ ~ cp ~").gain(0.26).room(0.22),
    s("hh*8").gain(0.05).mask("1 0 0 0 1 0 0 0").hpf(8000),
    note("<c3 ~ ~ eb3>").s("triangle").gain(0.1).lpf(620).release(0.18),
    note("<[c4,eb4,g4] ~ ~ [bb3,d4,g4]>")
      .s("triangle")
      .gain(0.035)
      .room(0.28)
      .release(0.18)
  ),
  // Act 3: reunion and fullness
  stack(
    s("bd [~ bd] bd [bd ~]").gain(1.0),
    s("~ cp ~ cp").gain(0.82),
    s("hh*16").gain(0.22).room(0.12),
    note("<c2 c2 eb2 g1>").s("triangle").gain(0.18).lpf(1000).release(0.12),
    note("<[c4,eb4,g4] [bb3,d4,g4] [ab3,c4,eb4] [g3,bb3,d4]>")
      .s("triangle")
      .gain(0.07)
      .room(0.2)
      .release(0.16)
  )
)
  .slow(2)
  .clip(0.92)
