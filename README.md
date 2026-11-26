# Local Agent Workbench

An unofficial source fork of [T3 Code](https://github.com/pingdotgg/t3code), maintained independently of T3 Tools, Inc. It runs a local interface for coding agents.

This fork removes the upstream product analytics sender, installation and account tracking for analytics, relay trace exporters, and mobile crash reporting. Agent feedback stays on the server. Optional hosted services and model providers still receive the requests needed to use them. [Privacy and diagnostics](docs/user/telemetry.md)

## Run from source

Install [Vite+](https://viteplus.dev/guide/), then run these commands from your development directory.

```sh
git clone -c core.longpaths=true https://github.com/WidgetWolf/local-agent-workbench.git
cd local-agent-workbench
vp i
vp run dev --no-seed
```

Open the pairing URL printed by the dev runner. Use clients and servers built from this fork on each device where you want these changes. The upstream website, installers, store apps and npm package distribute separate builds. The historical Arch Linux recipes under `packaging/aur` also install upstream AppImages. Build from this repository to run the fork.

[Development guide](docs/operations/00_development.md) | [Architecture](docs/internals/01_architecture.md) | [Source license](LICENSE) | [Upstream trademarks](TRADEMARK.md)
