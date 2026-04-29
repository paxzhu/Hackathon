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

## Hackathon Positioning

The demo focuses on the core shift from `artifact + comment` to `intent + synthesis`.

The local synthesis engine is deterministic for demo stability. The data shape is intentionally close to a real `/api/synthesize` response so the synthesis layer can later be replaced by an LLM-backed service.
