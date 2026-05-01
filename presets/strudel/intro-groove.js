// phaseveil / strudel / intro-groove
// Paste into https://strudel.cc/
// Drums: default Strudel map → tidal-drum-machines via .bank() (see strudel.cc/learn/samples/)
// Harmony: built-in pitched samples (e.g. piano) + space (~) and long releases for rests.

setcps(0.76)

stack(
  // Kick: two-bar phrases, half a bar of air at the end of every fourth cycle
  s("<bd ~ bd ~> <~ bd ~ ~> <bd ~ ~ bd> <~ ~ ~ ~>")
    .bank("<RolandTR808 RolandTR909>")
    .slow(2)
    .gain(0.98),
  s("<~ ~ ~ cp> <sd ~ ~ ~> <~ cp ~ ~> <~ ~ ~ ~>")
    .bank("RolandTR909")
    .gain(0.58)
    .room(0.14)
    .slow(2),
  s("<[hh:0 hh:1] ~ hh:2 ~ oh ~ ~ ~ ~>")
    .bank("RolandTR808")
    .gain(0.2)
    .cut(1)
    .hpf(5200)
    .slow(2),
  note("<c3 ~ ~ ~ g2 ~ ~ ~ eb3 ~ ~ ~ ~>")
    .s("piano")
    .gain(0.26)
    .clip(0.75)
    .lpf(1200)
    .release(0.28),
  note("<~ [c4,eb4,g4] ~ ~ <bb3,d4,g4> ~ ~ ~ ~>")
    .s("piano")
    .gain(0.11)
    .room(0.38)
    .size(0.78)
    .release(0.55)
)
  .clip(0.9)
