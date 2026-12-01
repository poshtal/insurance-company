# Insurance Company Backend

Course project (instructor-guided) of the AI Engineer program at AIT School, 09.2026 – 11.2026.

A REST API for an insurance company: users, cars and insurance policies,
plus document ingestion into a vector database and AI-based document search.

## Features

- **REST API** for users, cars and policies (NestJS, TypeORM, PostgreSQL)
- **Validation** with DTOs, class-validator and custom validators
- **Authentication & roles**: Basic auth, bcrypt-hashed passwords,
  global guard with `@Public()` / `@Roles()` decorators
- **Registration with email confirmation** via SMTP (one-time code, valid 24 h)
- **Document ingestion**: PDF, DOCX, TXT → cleaning → chunking with overlap →
  Qdrant (via LangChain) with metadata: page, insurance type, access level, version
- **Document versioning**: a new version replaces the old one,
  an outdated version is rejected
- **AI search**: the LLM classifies the question by insurance type,
  semantic search filters by insurance type and user role
  (customers see only public documents)

## Tech Stack

TypeScript, NestJS, TypeORM, PostgreSQL, LangChain, Qdrant, Gemini API,
Swagger, Nodemailer, Docker

## Running

1. Copy `.env.example` to `.env` and fill in the database, SMTP, Gemini and Qdrant settings.
2. Build and run:
   ```bash
   docker build -t insurance-company .
   docker run --env-file .env -p 3001:3001 insurance-company
   ```
3. Open Swagger UI at `http://localhost:3001/swagger`.

## Status

Learning project. Assembling retrieved chunks into the LLM context
for the chat answer is still in progress.
