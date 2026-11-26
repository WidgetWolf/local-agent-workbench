import * as Context from "effect/Context";
import type * as Effect from "effect/Effect";

/** Optional event observer. This fork ships no observer or transport. */
export class AnalyticsService extends Context.Service<
  AnalyticsService,
  {
    readonly record: (
      event: string,
      properties?: Readonly<Record<string, unknown>>,
      options?: { readonly anonymous?: boolean },
    ) => Effect.Effect<boolean>;
  }
>()("t3/telemetry/AnalyticsService") {}
