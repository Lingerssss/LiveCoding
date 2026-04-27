# phaseveil / sonic-pi / intro-groove
# Run this in Sonic Pi to establish a steady base pulse.

use_bpm 118

live_loop :kick do
  sample :bd_haus, amp: 2.0
  sleep 1
end

live_loop :snare do
  sleep 1
  sample :sn_dolf, amp: 1.2
  sleep 1
end

live_loop :hat do
  8.times do
    sample :drum_cymbal_closed, amp: 0.55, finish: 0.08
    sleep 0.25
  end
end
