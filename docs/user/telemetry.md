# Privacy and diagnostics

Local Agent Workbench removes the upstream product event sender and relay trace exporters. The app does not generate an analytics install ID, link provider or client identities for analytics, or upload mobile crash reports. Existing telemetry environment variables, managed policies and mobile preferences cannot enable these removed senders.

## Agent feedback

Feedback reports created in this fork stay on the server. You can inspect them with `t3 feedback list --json`. Previously recorded reports can retain their original delivery status.

## Connections and notifications

Providers receive the requests you make through them. Enabling T3 Connect uses its hosted relay for connectivity. **Settings > Sharing & access > Publish agent activity** can send project and thread titles, model names and turn status for [mobile notifications](./mobile-notifications.md). Use clients and hosts built from this repository for the fork's reporting behavior at both ends of a connection.

## Export diagnostics to your own OpenTelemetry receiver

Open **Settings → Maintenance → Diagnostics** (per environment) and enter OTLP HTTP endpoints (e.g. `http://localhost:4318/v1/traces`), save, and restart the server. Use **Test** to verify connectivity.

`T3CODE_OTLP_*_URL` and standard `OTEL_EXPORTER_OTLP_*` env vars override saved settings (use `T3CODE_OTLP_HEADERS` / `T3CODE_OTLP_PROTOCOL=http/protobuf` or the standard `OTEL_EXPORTER_OTLP_*` equivalents for auth and protobuf).
