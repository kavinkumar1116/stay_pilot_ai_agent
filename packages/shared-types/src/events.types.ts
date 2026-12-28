export interface DomainEvent<TPayload = Record<string, unknown>> {
  eventId: string;
  eventType: string;
  tenantId: string;
  timestamp: string;
  payload: TPayload;
  correlationId?: string;
}
