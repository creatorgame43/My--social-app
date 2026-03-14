import { NodeTracerProvider } from '@opentelemetry/sdk-trace-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { Resource } from '@opentelemetry/resources';
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions';
import { registerInstrumentations } from '@opentelemetry/instrumentation';
import { BatchSpanProcessor } from '@opentelemetry/sdk-trace-node';

// Create resource with service information
const resource = new Resource({
  [SemanticResourceAttributes.SERVICE_NAME]: process.env.OTEL_SERVICE_NAME || 'swahili-loop',
  [SemanticResourceAttributes.SERVICE_VERSION]: process.env.SERVICE_VERSION || '1.0.0',
});

// Create OTLP exporter
const otlpExporter = new OTLPTraceExporter({
  url: process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'https://ingest.kubiks.app',
  headers: {
    'x-kubiks-key': process.env.OTEL_EXPORTER_OTLP_HEADERS?.split('=')[1] || '',
  },
});

// Create and configure tracer provider
const tracerProvider = new NodeTracerProvider({
  resource: resource,
});

// Add span processor
tracerProvider.addSpanProcessor(new BatchSpanProcessor(otlpExporter));

// Register trace provider
tracerProvider.register();

// Register all auto-instrumentations
registerInstrumentations({
  instrumentations: [getNodeAutoInstrumentations()],
});

export { tracerProvider };
