# Devstack Control Room — pplx-lab

Repo-specific playbook deciding which agent owns what across 6 SDLC stages
for [pv-udpv/pplx-lab](https://github.com/pv-udpv/pplx-lab).

- **GitHub Copilot Pro+** vs **JetBrains Junie**
- Stages: triage · code changes · review · CI fix · security · release
- Interactive matrix, vendor comparison, 15 handoff breakpoints, 8-step playbook
- Full comparison as [matrix.xlsx](./matrix.xlsx)

Static site, no build step. Deploy to Cloudflare Pages via Direct Upload
or Git integration (build command: none, output dir: `/`).

Generated 2026-04-20.
