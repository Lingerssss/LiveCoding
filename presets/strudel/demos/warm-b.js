// phaseveil / story demo / warm-b
// Warm electronic narrative, with a tense and pulling act 2.

setcps(1.08)

slowcat(
  // Act 1: training camp, shared pulse
  stack(
    s("bd ~ [bd bd] ~").gain(1.0),
    s("~ cp ~ cp").gain(0.72).room(0.12),
    s("hh*8").gain(0.24).hpf(7000),
    note("<c3 ~ eb3 ~>").s("triangle").gain(0.16).lpf(900).release(0.14),
    note("<[c4,eb4,g4] ~ [bb3,d4,g4] ~>")
      .s("triangle")
      .gain(0.05)
      .room(0.18)
      .release(0.15)
  ),
  // Act 2: distance as tension
  stack(
    s("bd [~ bd] ~ bd").gain(0.9),
    s("~ cp cp ~").gain(0.48).hpf(1000),
    s("hh*16").gain(0.12).mask("1 0 1 1 0 1 0 1"),
    note("<c2 eb2 c2 g1>").s("triangle").gain(0.13).lpf(900).release(0.1),
    note("<g4 bb4 eb5 d5>")
      .s("triangle")
      .gain(0.045)
      .lpf(1800)
      .release(0.12)
  ),
  // Act 3: reunion and release
  stack(
    s("bd [~ bd] bd [bd ~]").gain(1.0),
    s("~ cp ~ cp").gain(0.84),
    s("hh*16").gain(0.22).room(0.12),
    s("rim ~ rim ~ rim rim ~ ~").gain(0.22).hpf(1600),
    note("<c2 c2 eb2 g1>").s("triangle").gain(0.18).lpf(1050).release(0.12),
    note("<[c4,eb4,g4] [bb3,d4,g4] [ab3,c4,eb4] [g3,bb3,d4]>")
      .s("triangle")
      .gain(0.07)
      .room(0.18)
      .release(0.16)
  )
)
  .slow(2)
  .clip(0.93)
