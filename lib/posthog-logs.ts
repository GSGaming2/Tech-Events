import { SeverityNumber } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { LoggerProvider, SimpleLogRecordProcessor } from "@opentelemetry/sdk-logs";

let registered = false;

export function registerPostHogLogs() {
  if (registered) return;
  registered = true;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
  if (!token || !host) {
    if (process.env.NODE_ENV !== "production") {
      const missing = !token ? "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN" : "NEXT_PUBLIC_POSTHOG_HOST";
      console.warn(`${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`);
    }
    return;
  }

  try {
    const provider = new LoggerProvider({
      resource: resourceFromAttributes({ "service.name": "next-js-demo" }),
      processors: [new SimpleLogRecordProcessor(new OTLPLogExporter({
        url: new URL("/i/v1/logs", host).toString(),
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        timeoutMillis: 2000,
      }))],
    });
    process.once("beforeExit", () => { void provider.shutdown().catch(() => {}); });

    const logger = provider.getLogger("next-js-demo.posthog");
    logger.emit({
      body: "Next.js Node runtime initialized",
      severityNumber: SeverityNumber.INFO,
      severityText: "INFO",
    });
  } catch {
    if (process.env.NODE_ENV !== "production") {
      console.warn("PostHog log exporter could not initialize.");
    }
  }
}
