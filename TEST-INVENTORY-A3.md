# Test inventory and traceability
Main suite 60 cases; supplemental 14 cases; historical 22 cases. Test names below are exact source names. Manual evidence remains pending. Numeric requirement identifiers are provisional until compared with original approved plan.

## overdrive-a3.test.js
- A3-28 initial energy
- A3-29 initial phase
- A3-30 invalid gain
- A3-31 negative gain
- A3-32 ready flag
- A3-33 active gain blocked
- A3-34 active boundary
- A3-35 cooldown boundary
- A3-36 large tick
- A3-37 negative tick
- A3-38 invalid tick
- A3-39 reset active
- A3-40 normal modifiers
- A3-41 cooldown activation
- A3-42 game over activation
- energy bounds
- activation gate and duplicate
- duration cooldown and modifiers
- game integration and reset
- damage resets combo and energy

## core-a3.test.js
- speed limit and diagonal
- bounds
- swept hit and miss
- stationary collision
- fixed step
- catchup cap
- pool bounded and reused
- damage immunity and end
- spawn and autofire
- reset
- resize
- deterministic simulation finite
- three distinct enemy classes and spawn sequence
- attack spreads and score per class
- particle and hostile caps

## audio-a3.test.js
- settings clamp and invalid values
- storage roundtrip
- storage failure and no audio support
- game emits shot and damage only on accepted hit
- game over event
- mock audio lifecycle
- voice cap, cleanup and limiter
- A3-56 audio cue ready
- A3-57 audio cue start
- A3-58 audio cue end

## browser-a3.spec.js
- T46 initial energy
- T47 activation initially blocked
- T48 launch
- T49 pause
- T50 resume
- T51 master percentage
- T52 music percentage
- T53 effects percentage
- T54 master input
- T55 persistence
- T56 defaults
- T57 mute persistence
- T58 portrait canvas
- T59 landscape canvas
- T60 runtime errors

## quality-a3.test.js
- A3-43 active damage accepted
- A3-44 normal projectile
- A3-45 active speed
- A3-46 combo expiry
- A3-47 opening scout
- A3-48 middle striker
- A3-49 late titan
- A3-50 warning ring state
- A3-51 float expiry
- A3-52 float reset
- A3-53 audio defaults
- A3-54 audio invalid mute
- A3-55 audio null
- A3-59 audio cue shot

## Requirement coverage gaps
Touch and keyboard activation at full energy, pause timer freeze, exact kill energy and combo milestones, visual quality, real device performance and audible quality require additional targeted evidence. Do not infer homologation from passing CI.
