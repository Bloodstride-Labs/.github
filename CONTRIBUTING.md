# Contributing to Bloodstride Labs

**Coding agents must read [AGENTS.md](AGENTS.md) before making changes or opening a pull request.**

For a library change, start with the [project directory](profile/README.md) and follow the contribution guide in that repository. The [task guide](profile/CONTRIBUTOR_GUIDE.md) lists open work by skill.

## Profile and website

Edit the public organization profile in [profile/README.md](profile/README.md). Update the task guide when replacing a featured issue. Keep issue recommendations open, unassigned and free of linked pull requests. The website lives under [site](site/).

Run the relevant checks from the repository root with Node.js 22 or later.

~~~sh
node tests/contribute.cjs
node tests/directory.cjs
node tests/workflows.mjs
node tests/workbenches.mjs
node tests/flagships.mjs
~~~

See the [local preview instructions](README.md#working-on-the-site) to check your changes in a browser.

## Pull request requirements

Use the [PR template](.github/pull_request_template.md) and include verification results. All authors except harshitgupta31415 must declare AI use. If assisted, list the model names on a separate `Model:` line, describe their role and explain how you checked the result.
