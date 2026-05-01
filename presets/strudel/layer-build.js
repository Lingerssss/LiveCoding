// phaseveil / strudel / layer-build
// Push the set forward by uncommenting the bottom layers. Drums use .bank() (tidal-drum-machines).

setcps(0.88)

stack(
  s("<bd [~ bd] bd [bd ~]> <bd ~ ~ bd ~ ~ ~ ~>")
    .bank("<RolandTR808 RolandTR909>")
    .gain(1.0),
  s("<~ cp ~ cp> <~ ~ ~ ~ cp ~ ~ ~>")
    .bank("RolandTR909")
    .gain(0.78)
    .room(0.18),
  s("hh*16")
    .bank("RolandTR808")
    .n("0 1 2 3 0 1 2 3")
    .gain(0.15)
    .cut(1)
    .hpf(6000)
    .mask("<1 1 1 1 1 1 0 0 1 0 1 0 1 1 0 0>"),
  note("<c2 ~ eb2 ~ g1 ~ ~ ~>")
    .s("piano")
    .gain(0.3)
    .clip(0.7)
    .lpf(sine.range(380, 1200).slow(8))
    .release(0.22),
  note("<[c4,eb4,g4] ~ [bb3,d4,g4] ~ [ab3,c4,eb4] ~ [g3,bb3,d4] ~>")
    .s("piano")
    .gain(0.13)
    .room(0.42)
    .size(0.82)
    .release(0.45)
// Uncomment for Layer cue (still TR family + space):
// , s("<rim ~ rim ~> <~ ~ rim ~>")
//     .bank("RolandTR808")
//     .gain(0.52)
//     .hpf(1400)
// Uncomment for ghost hats + digital rests:
// , s("hh*32")
//     .bank("RolandTR909")
//     .gain(0.09)
//     .mask("1 0 1 0 1 1 0 1 0 0 1 0 1 0 1 0")
// Uncomment for Twist cue (short stab, then silence in pattern):
// , note("<c5 ~ eb5 ~ g5 ~ bb5 ~>")
//     .s("piano")
//     .gain(0.09)
//     .lpf(sine.range(900, 2400).slow(6))
//     .release(0.12)
)
  .clip(0.93)
