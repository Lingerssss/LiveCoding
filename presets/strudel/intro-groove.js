// phaseveil / strudel / intro-groove
// Paste into https://strudel.cc/ and use this as the calmer opening section.

setcps(0.82)

stack(
  s("bd ~ [bd bd] ~")
    .gain(1.0),
  s("~ cp ~ cp")
    .gain(0.72)
    .room(0.12),
  s("hh*8")
    .gain(0.22)
    .hpf(7000),
  note("<c3 ~ eb3 ~>")
    .s("triangle")
    .gain(0.22)
    .lpf(900)
    .release(0.2),
  note("<[c4,eb4,g4] ~ [bb3,d4,g4] ~>")
    .s("sawtooth")
    .gain(0.12)
    .room(0.35)
    .size(0.75)
    .release(0.3)
)
  .clip(0.9)
