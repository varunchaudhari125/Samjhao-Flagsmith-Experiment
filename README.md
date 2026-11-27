# Samjhao: do students learn CS concepts better in Hinglish or English?

A tiny live A/B test built for **WeMakeDevs Toggle Wars, Track 1 (Test Something Real)**.

Each visitor reads three short CS explanations (recursion, hash tables, binary search) and answers one multiple-choice question after each. A Flagsmith flag decides which explanation style the visitor sees. The questions and options are identical in both versions, so only the explanation text changes.

## The experiment
| Item | Setting |
|---|---|
| Question | Does Hinglish vs English explanation change the share of correct answers? |
| Flag | `explanation_language` (multivariate, variations labelled `english` and `hinglish`) |
| Success event | `quiz_correct`, sent with `flagsmith.trackEvent` each time a question is answered correctly |
| Identity | Random anonymous ID stored in the browser (no personal data) |
| Exposure | `flagsmith.getExperimentFlag("explanation_language")` after `identify()` |

## How Flagsmith is used
- `flagsmith.init({ environmentID, enableEvents: true })`, then `identify(userId)`.
- `getExperimentFlag` reads the variation and records the exposure in one call.
- `trackEvent("quiz_correct")` records the conversion; events are flushed on finish and on page hide.
- If Flagsmith cannot be reached, the app falls back to English so the quiz still works (these visitors are not in the experiment).

## Run it locally
No build step. From this folder:
```
python -m http.server 8000
```
Open http://localhost:8000. Without a key it runs in preview mode (English only).

## Set up Flagsmith
1. Create a project at flagsmith.com and copy the **client-side Environment Key** into `config.js`.
2. Create a **multivariate** feature `explanation_language`. Give each variation a label: `english` and `hinglish` (labels are required for exposure counting).
3. Create an experiment on that flag with the metric event `quiz_correct` (the name is case-sensitive).
4. Experimentation needs a connected data warehouse for the environment; follow Flagsmith's experiment docs for the one you use.
5. Start the experiment, then do not change the metric or flag type while it runs.

## Deploy (free)
Push this folder to GitHub, then enable GitHub Pages (Settings, Pages, branch `main`, folder `/`). Share the link.

## Results
_To fill in after the experiment closes: number of visitors per variation, correct-answer rate per variation, and what the result means (including "no clear difference" if the sample is small)._

## Limitations
- Small, self-selected sample (friends and classmates), so results are indicative only.
- Three questions, one topic area; short-term recall, not long-term learning.
- Multiple answers per visitor are counted as separate events by the same identity.

## Files
`index.html`, `style.css`, `app.js` (logic and Flagsmith calls), `concepts.js` (content), `config.js` (key and names), `vendor/flagsmith.js` (Flagsmith browser SDK 12.4.0).
