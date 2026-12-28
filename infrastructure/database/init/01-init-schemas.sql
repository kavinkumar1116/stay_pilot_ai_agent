-- StayPilot AI: PostgreSQL + pgvector Initialization Script
-- Creates isolated schemas and restricted service roles.

CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create per-service schemas
CREATE SCHEMA IF NOT EXISTS auth_schema;
CREATE SCHEMA IF NOT EXISTS property_schema;
CREATE SCHEMA IF NOT EXISTS resident_schema;
CREATE SCHEMA IF NOT EXISTS billing_schema;
CREATE SCHEMA IF NOT EXISTS ticket_schema;
CREATE SCHEMA IF NOT EXISTS notification_schema;
CREATE SCHEMA IF NOT EXISTS ai_agent_schema;
CREATE SCHEMA IF NOT EXISTS document_schema;

-- Note: In production, create dedicated roles with least-privilege schema grants
-- and set strong passwords via environment-specific provisioning scripts.
