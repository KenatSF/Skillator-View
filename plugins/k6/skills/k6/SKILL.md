---
name: k6
description: Load test an HTTP service with Grafana k6 and report latency, error rate and throughput against explicit limits. Use for "load test", "stress test this API", "how many users can it take", "p95 under load", or a perf baseline for a server endpoint. Not for browser rendering, animation or bundle performance.
---

# k6

k6 is a command-line program, not a library. Check it with `k6 version`. If it is missing, give the user the install page, https://grafana.com/docs/k6/latest/set-up/install-k6/, or run it from the `grafana/k6` Docker image. For API details, run `k6 x docs` on k6 2.x or read https://grafana.com/docs/k6/latest/.

## Before the run

1. Confirm the target. Load test only a local, staging or test host, or a host the user named for this test. Production, or a service someone else runs, needs the user's explicit yes, because the run can take it down or cost money.
2. Write the limits first: which latency percentile, which error rate, at what request rate. With none given, propose them and say they are yours.
3. Pick the load model.
   - A target request rate: `constant-arrival-rate`. k6 keeps sending when the server slows down, so queueing shows up in the numbers.
   - A number of simultaneous users: `constant-vus` with a `sleep` that matches real use.
   - The breaking point: `ramping-arrival-rate`, raised until a threshold fails.

## Script

Copy [scripts/load.js](scripts/load.js) into the project and edit the request and checks. It takes its settings from the environment:

```bash
BASE_URL=http://localhost:3000 RATE=50 DURATION=30s k6 run --summary-export=k6-summary.json load.js
```

Keep secrets in environment variables, never in the script. k6 sends anonymous usage statistics to Grafana. Add `--no-usage-report` to turn that off.

## Read the result

- Exit code 0 means every threshold held. Exit code 99 means a threshold failed. Any other code means the test itself broke, so there is no result.
- `dropped_iterations` above zero means k6 could not reach the rate you asked for. Raise `MAX_VUS` or lower `RATE` and run again. Do not report that run.
- `http_req_failed` above zero: read the failing responses before you quote latency. Fast errors make a slow service look quick.
- Check CPU on the machine that runs k6. At its limit, you measured k6.
- Run it three times. If p95 moves more than the difference you want to claim, you have no result yet.

## Under poteto-mode

This is the measuring tool for the server side of the Perf issue and Hillclimb playbooks. Take the baseline and the post-fix number with the same script, rate, duration and machine. Pass each number through pstack's **benchmark-checklist** before you report it. Keep both summary files as the artifacts to compare.
