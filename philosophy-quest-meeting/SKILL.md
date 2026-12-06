---
name: philosophy-quest-meeting
description: Complete or revise one Philosophy Quest course meeting using the established interactive-learning model, including slide structure, narration scripts, Nexabot voice files, shared audio-player integration, and verification. Use only for the Filsafat Ilmu Komputer Philosophy Quest project, not for unrelated presentations or generic TTS work.
---

# Philosophy Quest Meeting

Build the requested meeting as a coherent learning unit that a lecturer can present and a student can revisit independently.

## Start from evidence

- Inspect the current `index.html`, the target meeting, the official RPS in the workspace, and any existing narration/audio before editing.
- Treat Meeting 1 as the interaction and audio baseline, not as permission to copy its subject matter or invent target-meeting content.
- Preserve the meeting's RPS outcomes, continuity with adjacent meetings, and established case mapping. Flag a real source conflict instead of silently resolving it by assumption.
- Read [references/model.md](references/model.md) before restructuring slides, writing narration, generating audio, or changing the player.

## Complete one meeting

Work in this order; do not write narration or generate audio before the slides are finalized.

1. **Review the slide material first.** Read the target meeting's current slides in `index.html` against the RPS for conceptual accuracy, sequence, cognitive load, case consistency, and alignment with activities, checks, and reflection.
2. **Restructure to a compact sequence.** Condense the slides to the seven-slide baseline — or a different count only when the outcomes genuinely require it, with the deviation explained. Each slide keeps one main teaching job; the goal is comprehension, consistency, and clean formatting: a visible conceptual path, one stable main case, and terminology explained before being used as shorthand.
3. **Finalize and format the slides in the app.** Rewrite the meeting's `slides` array in `index.html` so the app matches the narration one-to-one. Keep headings, bullets, numbered steps, and KEY labels consistent across the slides, and confirm the layout stays tidy at a 390-pixel mobile viewport.
4. **Write narration after the slides are final.** One narration per slide, explanatory and conversational rather than a verbatim reading of the visible slide.
5. **Create one audio file per slide.** Use the established Nexabot settings unless the user changes them. Never substitute browser `speechSynthesis` for final audio.
6. **Extend the shared player** through the meeting-to-audio configuration (e.g. `AUDIO_MEETINGS`) rather than copying player logic per meeting. Keep manual browsing fully usable without audio.
7. **Verify** source alignment, filenames, audio validity, playback states, direct slide selection, automatic advance, final-slide stopping, mobile layout, and console output.

Use `node scripts/validate-audio.mjs <audio-directory> <expected-count>` to validate a completed audio set.

## Stop conditions

- Generate a single sample first when the voice or pronunciation has not yet been approved. Continue the set only after approval.
- Do not regenerate approved audio merely to change filenames or integration code.
- Do not modify other meetings unless required for a genuinely shared component; keep such changes backward-compatible and test Meeting 1 again.
