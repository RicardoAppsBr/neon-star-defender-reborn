# Alpha 2.1 — Audio & Immersion Evolution
Base: Alpha 2 HF1. Original procedural oscillator music and effects; no external assets. Master/music/effects sliders and mute persist locally. Audio unlock on mission gesture; pause/visibility/blur silence audio. Game remains playable without Web Audio. Game-over cue is allowed to finish; music scheduling stops at game over. Backgrounding silences all audio. No Pages change. Manual tests: launch audio, shot/enemy/hit/kill/damage, music, mute, each slider, reload persistence, pause/background/resume, game over, Android and desktop. VAL-NSD-ALPHA-002 outstanding: independent ZIP extraction/hash, desktop controls/stability, FPS high/low/min, 3.3.3 audit. Automated tests do not establish audible quality or browser compatibility.

HF1: runtime regression imports corrected; async UI cue; voice cap and cleanup tests; Chromium smoke test; preview; compressor (not a true peak limiter). Actual audible quality and Android remain pending. Prior audit findings tracked; no claim of complete closure before tests. Previous ZIP and commits retained in history.

HF1.1: see HF1.1.md for test reliability correction and evidence limitations.
