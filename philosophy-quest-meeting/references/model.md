# Philosophy Quest meeting model

## Purpose

Each meeting must work in two contexts:

- lecturer-led presentation, where audio remains optional;
- independent review, where audio can explain the active slide and guide progression.

The goal is comprehension and active reasoning, not reproducing a PowerPoint deck in a browser.

## Pedagogical baseline

Meeting 1 established a compact seven-slide pattern:

1. orientation and learning direction;
2. one concrete primary case;
3. first foundational concept;
4. next concept or organizing framework;
5. connection to Filsafat Ilmu Komputer or Teknik Komputer;
6. distinction, comparison, or guided application;
7. application, summary, exit task, and bridge to the next meeting.

Adapt the roles to the target outcomes. Keep these invariants:

- one primary idea per slide;
- a visible conceptual path rather than a list of disconnected definitions;
- one stable main case within a meeting; comparison examples may support transfer but must not replace it accidentally;
- technical and philosophical questions are distinguished without portraying either as unimportant;
- slide, exploration, challenge, quick check, and reflection reinforce the same outcome;
- terminology is introduced in plain language before being used as shorthand;
- the closing slide asks the learner to produce or explain something, not merely reread a summary.

### Slide formatting

Restructure the meeting's `slides` array in `index.html` before writing narration, so the slide count, narration count, and audio count stay equal.

- Condense to the seven-slide baseline unless the outcomes genuinely require otherwise.
- Keep one idea per slide and a consistent style: short headings, one kind of list per slide, and no verbatim definition walls.
- Use the app's slide renderer conventions consistently: `1.` for ordered steps, `•` for parallel bullets, and an ALL-CAPS `LABEL —` line for a bold label followed by its value.
- Prefer sentence case for headings; reserve ALL-CAPS for short labels only.

## Narration

- One narration maps to one slide and one audio file.
- Aim for roughly 35–55 seconds unless the slide needs less.
- Explain relationships, add a useful example or prompt, and use short pauses around questions.
- Do not read headings, bullets, symbols, or capitalization mechanically.
- Use a calm, clear, friendly lecturer voice and consistent terminology.
- Review pronunciation-sensitive terms before generating the whole set.

Write the approved scripts to `NASKAH_AUDIO_PERTEMUAN_<N>.md` and store audio under `audio/pertemuan-<NN>/slide-<NN>.wav`.

## Nexabot workflow

The approved Meeting 1 baseline used Nexabot Voice Generator with Natural TTS and the Achernar voice. Nexabot returned WAV files and imposed an Unlimited-mode cooldown between generations.

1. Generate slide 1 as a sample when a voice has not been approved for the meeting.
2. Let the user listen before generating the remaining files.
3. Keep the same model and voice across one meeting unless a regeneration is explicitly requested.
4. Save the newest result immediately using the canonical filename; do not confuse it with older results shown in Nexabot.
5. Retain WAV as the source format. Convert only when the application has a demonstrated need.

Do not use Web Speech API or browser `speechSynthesis`; it previously destabilized the user's Chrome environment and is not a persistent deliverable.

## Player behavior

Use one shared playback engine and a meeting-to-audio configuration, not duplicated functions for each meeting.

- Page load is silent.
- Pressing Play starts the active slide and activates audio mode.
- Pause preserves the current time; resuming continues it.
- While audio mode is active, Previous, Next, keyboard navigation, or direct slide selection stops the old file and starts the target slide from the beginning.
- While audio mode is inactive, navigation changes slides silently.
- When a file ends, advance one slide and play its file.
- At the final slide, stop and deactivate audio mode.
- Leaving the module stops and releases the current audio.
- Missing or blocked audio produces a visible, nonfatal message.
- Show current state and progress, use accessible button names/states, and keep the controls usable on mobile and fullscreen layouts.

Meeting 1 acceptance behavior is the regression baseline: seven selectable slide indicators, play/pause, jump from slide 1 to slide 5, automatic advance, and clean stop after slide 7.

## Verification checklist

- RPS outcome and meeting content agree.
- Slide count equals narration count and audio count.
- Filenames are contiguous and zero-padded.
- Every audio file is a readable WAV with plausible duration.
- Starting, pausing, resuming, direct selection, Previous, Next, auto-advance, and final stop work.
- Navigating after a pause clears stale slide/audio status.
- Leaving the module stops playback.
- Manual learning remains available when audio is absent or disabled.
- No horizontal overflow appears at a 390-pixel mobile viewport.
- No new application errors appear in the console; third-party tracking warnings are not application failures.
