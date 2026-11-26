# Product analytics

Upstream components may still accept events through compatibility interfaces. Production composition must leave those interfaces without a sender. Never read provider sign-in files for analytics or attach analytics identifiers to connection URLs.

Local usage accounting supplies user-facing usage views. Explicit user-configured OpenTelemetry export is documented in [Privacy and diagnostics](../user/telemetry.md).
