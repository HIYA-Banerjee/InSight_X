-- InsightX AI PostgreSQL init script
-- Creates shadow database for Prisma migrations

CREATE DATABASE insightx_shadow
    WITH OWNER = insightx;
