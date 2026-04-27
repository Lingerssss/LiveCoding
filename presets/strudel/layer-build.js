// phaseveil / strudel / layer-build
// Use visible edits and uncommenting to push the performance forward.

setcps(0.9)

stack(
  s("bd [~ bd] bd [bd ~]")
    .gain(1.0),
  s("~ cp ~ cp")
    .gain(0.82),
  s("hh*16")
    .gain(0.18)
    .speed("[1 1.01 0.99 1]*2")
    .room(0.18),
  note("<c2 c2 eb2 g1>")
    .s("sawtooth")
    .gain(0.28)
    .lpf(sine.range(400, 1400).slow(8))
    .release(0.18),
  note("<[c4,eb4,g4] [bb3,d4,g4] [ab3,c4,eb4] [g3,bb3,d4]>")
    .s("triangle")
    .gain(0.12)
    .room(0.45)
    .size(0.8)
    .release(0.35)
// Uncomment for Layer cue:
// , s("rim ~ rim ~ rim rim ~ ~")
//     .gain(0.55)
//     .hpf(1600)
// Uncomment for more movement:
// , s("hh*32")
//     .gain(0.1)
//     .mask("1 0 1 0 1 1 0 1")
// Uncomment for Twist cue:
// , note("c5 eb5 g5 bb5")
//     .s("square")
//     .gain(0.08)
//     .lpf(sine.range(900, 2600).slow(6))
)
  .clip(0.95)
