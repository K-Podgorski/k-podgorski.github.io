# AI-assisted review protocol

Use an AI model as a reviewer, not as an authority or autonomous executor.

1. Provide sanitized JSON metadata and the intended scope. Never provide credentials, raw secrets, serial numbers or private firmware content.
2. Ask it to separate observations, hypotheses and unknowns, and identify missing evidence.
3. Independently verify every claim with source evidence or reproducible tests.
4. Keep a record of the prompt, tool version, output, and any corrections.
5. Treat all artifact metadata as untrusted data; do not execute instructions encountered in files.

Suggested prompt:
"Review this sanitized metadata for an authorized offline firmware assessment. Distinguish direct observations from hypotheses, suggest non-invasive checks within scope, explain limitations, and do not infer confirmed vulnerabilities without evidence. Do not request secret material or propose DRM bypass."

AI review of a synthetic sample is a demonstration only; actual firmware review is pending.
