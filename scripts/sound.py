"""Synthesize the NOVA score using the standard library."""
from array import array
from math import exp, pi, sin, sqrt, tanh
from pathlib import Path
from random import Random
import wave

RATE = 48000
DURATION = 12
MIX = [array('f', [0.0]) * (RATE * DURATION) for _ in range(2)]
NOISE = Random(3040)
TAU = 2 * pi


def cue(start, duration, synth, pan=0.0):
    origin = round(start * RATE)
    left, right = sqrt((1 - pan) / 2), sqrt((1 + pan) / 2)
    for i in range(min(round(duration * RATE), RATE * DURATION - origin)):
        t = i / RATE
        edge = min(1.0, t * 500, (duration - t) * 95)
        sample = synth(t) * edge
        MIX[0][origin + i] += sample * left
        MIX[1][origin + i] += sample * right


def tone(start, seconds, hz, amplitude, pan=0.0, bend=0.0):
    cue(start, seconds, lambda t: amplitude
        * (sin(TAU * (hz * t + bend * t * t / 2)) + .17 * sin(TAU * hz * 2 * t))
        * exp(-4.6 * t / seconds), pan)


def pressure(start, length, amplitude, reverse=False, pan=0.0, cutoff=0.085):
    low = 0.0

    def synth(t):
        nonlocal low
        low += cutoff * (NOISE.uniform(-1, 1) - low)
        phase = (t / length)
        envelope = phase ** 2.6 if reverse else (1 - phase) ** 1.6
        return low * amplitude * envelope

    cue(start, length, synth, pan)


for time, hz, pan in [(0, 56, 0), (2, 66, -.11), (4, 55, .11), (6, 65, 0), (8, 48, .04), (10, 59, 0)]:
    tone(time, .91, hz, .38, pan, -24)
for time, hz, pan in [(.15, 740, -.28), (.47, 1090, .30), (.56, 1470, .41),
                      (2.28, 404, -.63), (2.52, 648, .63), (2.81, 1110, 0)]:
    tone(time, .20, hz, .077, pan, -220)
pressure(1.54, .46, .62, True, -.47)
pressure(1.62, .38, .61, True, .46)
pressure(2, .51, .24, False, .11)
for time, hz, pan in [(4.18, 98, -.43), (4.52, 148, 0), (4.92, 220, .44), (5.34, 294, .12)]:
    tone(time, .72, hz, .14, pan, 19)
pressure(5.49, .51, .55, True, .24)
for step, time in enumerate([6.18, 6.43, 6.68, 6.93, 7.22, 7.48]):
    tone(time, .33, 215 * (2 ** (step / 5)), .14, (step - 2.5) / 5, 90)
pressure(7.66, .34, .60, True, .4)
pressure(8.03, 1.04, .49, False, -.65, .33)
pressure(8.06, 1.00, .43, False, .65, .43)
tone(8.95, .46, 84, .15, bend=-25)
pressure(9.73, .27, .42, True, .13)
tone(10.23, 1.54, 293.66, .19, -.24)
tone(10.32, 1.52, 440, .15, .20)
tone(10.49, 1.45, 587.33, .13, .04)

peak = 0.0
result = array('h')
for left, right in zip(*MIX):
    for sample in (left, right):
        value = .91 * tanh(1.56 * sample)
        peak = max(peak, abs(value))
        result.append(round(value * 32767))
assert len(result) == 2 * RATE * DURATION and .36 < peak < .91, peak
with wave.open(str(Path(__file__).resolve().parents[1] / 'assets' / 'nova-cues.wav'), 'wb') as wav:
    wav.setparams((2, 2, RATE, 0, 'NONE', 'PCM'))
    wav.writeframes(result.tobytes())
print(f'{DURATION}s stereo, peak {peak:.3f} FS')
