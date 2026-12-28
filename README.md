# portfolio

Source of [abhnvgrg.vercel.app](https://abhnvgrg.vercel.app). Plain HTML, CSS and a little JavaScript, no build step.

- `index.html`, `style.css` and `app.js` are the page.
- `chairlift/` plays back a recorded run of [Chairlift](https://github.com/abhnvgrg/chairlift).
  `recording.json` comes from `python -m benchmarks.record` in that repo.
- `fonts/` holds [Host Grotesk](https://github.com/Element-Type/HostGrotesk), under the SIL Open Font License.

The chart uses the timings in Chairlift's `benchmarks/results/8-seats/batching.json`.

To see it locally, run `python -m http.server` in this folder.
