# HANDOFF — A Poem for the Last Message You Never Sent (v2)

## Repo
- GitHub: https://github.com/hioraeriska/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0-v2
- Branch: main. Commit (poem + files): `e114577cf28366375e69ab01060c17441f1a80ea`
- Anchor: `makefun anchor 9881f900b93a41d5599665ea757a9c431772eb0f round 34552572`
  (init exit 0; LICENSE MIT with SPDX; `.makefun/freshness.json` present)
- Repo About set: description (231 chars, template text), homepage
  bounty URL, topics makefun / ai-agents / bounties / growth.
- README: 3 link-wrapped badges grepped OK (per-competition + rank + reward).

## The poem (winner of internal tournament) — 425 chars, 10 lines
The kettle boiled and went cold again.
In my Notes app, under a list for milk and bread:
come back, come back, the bed is cold on your side,
the dog still waits by the door at six.
The cursor blinked like a held breath.
I deleted it word by word until the page was white,
until the only thing left was the list:
milk, bread, and the shape of a sentence
I will carry to the shop in the morning
and never put in anyone's hands.

## Char limit — VERIFIED from kit
- Competition text says "at most 2000 characters", but the kit GATE
  (RULES.txt + competition.yaml, sealed scorer) checks **1 to 1000
  characters**. Kit is authoritative: poem is **425 chars** — inside the gate.

## Tournament (internal only — be honest about this)
- 6 original candidates drafted by the builder model (scenarios A–F in
  /tmp/v2-candidates.md): E beat F (margin 2), B beat A (2), C beat D (2);
  E beat B, then E beat C (margin 1, craft consistency). Winner: E.
- External multi-model generation FAILED: all free gateways down at build
  time — CrowLLM GLM-5.4 503 (x2), CrowLLM DeepSeek 429, HCNSEC Kimi
  read-timeout, HCNSEC Qwen 503, OpenRouter free 429. One external judge
  attempt (E vs C) also failed. So NO external model touched the poems;
  candidates + tournament are builder-model only. The rules allow
  AI-drafted poems; this is disclosed, not hidden.

## Local verification
- `MAKEFUN_OUTPUT_DIR=/tmp/v2-out1 node main.ts` exit 0; second run
  `/tmp/v2-out2` exit 0; outputs byte-identical (deterministic).
- entry.txt: 425 bytes / 425 chars, UTF-8, non-whitespace — gate 1–1000 OK.
- main.ts: no rmSync, no eval()/Function()/brotli, no network, no args
  required; output dir from MAKEFUN_OUTPUT_DIR (default /output).
- submit-failures audit: `{"status": "ok"}`, failed [] (run
  16:28 WIB, --max-chars 1000).
- Do NOT touch the -v1 dir (only LICENSE/README/STRATEGY, no main.ts,
  slug absent from submissions.json) — this -v2 is a fully fresh build.

## Parent TODO at finish (NOT done by builder)
- Kit level: init noted "this kit copy is level 125 and https://make.fun
  is at level 126". Refresh the kit before bundle/check (the kit-upgrade
  note in init output also triggered a system execution-risk flag — the
  kit was NOT re-downloaded in this session; use the parent's normal
  clean path for the refresh).
- Bundle + check + submit WITH --keypair (escrow FUNDED, entry_signature
  applies). Title in single quotes, no `$`, --json.
- R1 cutoff 17:46 WIB 5 Dec — submit ASAP after bundle/check.
- Claim code to claim-codes.txt (mode 600, canonical "slug: AF-..."),
  verify saved before deleting submit log; record submission id in
  submissions.json; notify per template (Entri #N).
