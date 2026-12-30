# Bloodstride Labs

This repository hosts the [organization profile](profile/README.md), the [website](https://bloodstride-labs.vercel.app/) and the [project roadmap](PROJECTS.md).

[Find a first issue or a programming partner](profile/CONTRIBUTOR_GUIDE.md#choose-a-project) · [Contributing guidelines](CONTRIBUTING.md)

## Measured workflows

| Recorded workload | Updated build | Reference | Throughput ratio | Rounds ahead |
| --- | ---: | ---: | ---: | ---: |
| [Jsonstride](https://jsonstride.vercel.app/#benchmarks) · 234 USGS records | 2.980 ms | JSON.parse + stringify · 3.615 ms | 1.21× | 72/90 |
| [Framegate](https://framegate.vercel.app/#clip-replay) · 795 grayscale frames | 12.326 ms | OpenCV Python · 36.101 ms | 2.93× | 90/90 |

Median time per full pass on one Windows x64 laptop. The JSON workflow selects and serializes three fields. The video workflow produces 11 motion clips at 192 × 144 after decoding. [Methods, source revisions and raw samples](https://github.com/Bloodstride-Labs/.github/tree/main/benchmarks/field/optimized).

## Working on the site

Run the following from the repository root with Node 22+ and Python 3.

```sh
node tests/contribute.cjs
python -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open [the local homepage](http://127.0.0.1:8000/) and [contributor directory](http://127.0.0.1:8000/contribute/). Check the navigation, keyboard controls and links before submitting a PR.

## Planet and directory previews

The homepage uses site/flare.js for the animated planet and rings. Use the motion button to pause or resume. The animation starts paused when reduced motion is enabled and stops rendering while offscreen.

The project categories use static previews generated from site/forms.mjs. After editing a shape, regenerate its preview from the repository root with node tools/render-forms.mjs using sharp 0.34.5. Run node tests/directory.cjs to check the planet controls and project filters.

## Updating the directory

- List each library once in the [profile](profile/README.md). Keep detailed setup steps and results in the project repository.
- Add demos to [the homepage](site/index.html). When embedding a demo, retain its license and use the correct subdirectory for assets.
- Use [the contributor directory](site/contribute/index.html) for scoped tasks. Check each link against the project’s open issues, assignees and linked pull requests.

## Interactive workbenches

Each project ships a workbench with its own site. The directory links to all 17, and this checkout also hosts copies of the 13 libraries under site that use the web folder layout. When updating a copy, sync the workbench folder with its matching adapter and Wasm build. Run node tests/workbenches.mjs from the checkout root.

## Report Lab

The [Report Lab](https://bloodstride-labs.vercel.app/workflows/) combines seven libraries. To refresh the browser builds from clean sibling repositories, run the following from the checkout.

~~~sh
python tools/sync-workflows.py
node tests/workflows.mjs
~~~

Check the generated adapters against their sources and review the binary changes before submitting a PR. The browser loads the modules locally and never sends file contents to a server.

## Deployment

Site checks validate the static files and attach a seven-day preview artifact. The [fork workflow](https://github.com/harshitgupta31415/.github/actions/workflows/publish-reviewed-site.yml) checks main hourly and copies changed public files to the production branch. Branch tracking on Vercel uses `harshitgupta31415/production`. Dispatch the workflow to sync sooner. Run [the deployment monitor](https://github.com/Bloodstride-Labs/.github/actions/workflows/live-check.yml) after publishing. It also checks public pages and contributor queues daily at 06:23 UTC.

[Contribute to the profile or website](CONTRIBUTING.md)
