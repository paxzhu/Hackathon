# Converge

Converge is a static Hackathon MVP for collaborative AI-native creation.

Instead of letting every teammate generate a separate draft, Converge keeps one shared artifact. Teammates submit Intent Cards, then the synthesis layer produces:

* a shared understanding,
* explicit conflict handling,
* per-intent contribution coverage,
* one generated landing page artifact,
* round-based version history.

## Run

Open `index.html` in a browser.

No install step is required.

## Demo Flow

1. Start with the preloaded five teammate intents.
2. Click `Synthesize` to create or refresh the shared artifact.
3. Open the `Brief` tab to show the structured synthesis output.
4. Click `Load round 2`.
5. Click `Synthesize` again to show how a living version absorbs the next round.
6. Use `Version diff` to show what changed from the previous version.
7. Use `Copy Brief` or `Export HTML` to prove the synthesis output and artifact are inspectable.

## 3-Minute Pitch

1. Pain: AI lets every teammate generate a complete version, so collaboration forks.
2. Shift: Converge changes the unit from `artifact + comment` to `intent + synthesis`.
3. Demo: five teammate intents enter one shared goal, then one artifact is synthesized.
4. Proof: coverage shows how each contribution survived; conflicts show how tradeoffs were resolved.
5. Iteration: round 2 updates the same living version instead of creating parallel drafts.

## Hackathon Positioning

The demo focuses on the core shift from `artifact + comment` to `intent + synthesis`.

The local synthesis engine is deterministic for demo stability. The data shape is intentionally close to a real `/api/synthesize` response so the synthesis layer can later be replaced by an LLM-backed service.
