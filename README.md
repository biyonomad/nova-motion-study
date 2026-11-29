# NOVA Motion Study

Explore the original NOVA V2 procedural signal animation and synthesized score. The browser storyboard adds a frame scrubber for the recovered Canvas source.

## Try it

Open `index.html` in a desktop browser. Navigate the storyboard with its buttons and move the timeline slider to compare the six original signal states. The slider draws one frame per input without autoplay. Storyboard transitions honor reduced-motion preferences.

Run `python3 scripts/sound.py` to generate the original deterministic 12-second stereo score in `assets/nova-cues.wav`. The WAV is a local build product.

## Scope

This release includes the original signal renderer and audio synthesis code. Full production framing, Three.js and GSAP runtime, HyperFrames registry components, rendered benchmark media and reference media remain outside the repository. The browser presentation uses ordinary HTML, Canvas, CSS and a local script.

## License

The owner’s licensing decision is pending.
