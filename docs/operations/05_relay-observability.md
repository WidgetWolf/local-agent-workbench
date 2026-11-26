# Relay observability

The fork's relay keeps a 1% sample of console output and uncaught exceptions in the operator's Cloudflare account. Invocation logs are disabled because they include raw request URLs. Check the deployed relay's `/health` endpoint for availability.

For a tunnel cleanup incident, set `RELAY_TUNNEL_CLEANUP_MODE=off` and redeploy. See [managed tunnel cleanup rollout](./03_release.md#managed-tunnel-cleanup-rollout).

The fork omits the mobile crash and trace ingestion endpoint and the Axiom exporters. On mobile, startup crash records are available locally in **Settings → About T3 Code → Diagnostics**.
