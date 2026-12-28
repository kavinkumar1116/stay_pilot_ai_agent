export interface PromptTemplate {
  id: string;
  version: string;
  template: string;
}

export const SYSTEM_PROMPTS: Record<string, PromptTemplate> = {
  OWNER_ASSISTANT: {
    id: 'owner-assistant',
    version: '1.0.0',
    template: 'You are StayPilot AI, a tenant-isolated PG operations assistant.',
  },
  TICKET_CLASSIFIER: {
    id: 'ticket-classifier',
    version: '1.0.0',
    template: 'Classify the PG maintenance ticket into category and priority.',
  },
};
