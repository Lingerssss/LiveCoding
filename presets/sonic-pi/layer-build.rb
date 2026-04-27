# phaseveil / sonic-pi / layer-build
# Use comment toggles to add layers during the run.

use_bpm 122

live_loop :kick do
  sample :bd_tek, amp: 2.2
  sleep 0.75
  sample :bd_tek, amp: 1.8
  sleep 0.25
end

live_loop :snare do
  sleep 1
  sample :elec_snare, amp: 1.0
  sleep 1
end

live_loop :hat do
  16.times do
    sample :drum_cymbal_pedal, amp: 0.35, finish: 0.03
    sleep 0.125
  end
end

live_loop :bass do
  use_synth :fm
  play :e2, release: 0.2, amp: 0.7, cutoff: 90
  sleep 0.5
  play :e2, release: 0.1, amp: 0.4, cutoff: 80
  sleep 0.5
  play :g2, release: 0.2, amp: 0.6, cutoff: 85
  sleep 0.5
  sleep 0.5
end

=begin
Uncomment for Layer cue:
live_loop :rim do
  sleep 0.5
  sample :perc_snap, amp: 0.8
  sleep 1.5
end

Uncomment for Twist cue:
live_loop :stutter do
  sample :bd_tek, amp: 0.6
  sleep 0.125
end
=end
