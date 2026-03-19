# notetop - MVP

## Visão
Aplicativo de notas multiplataforma (mobile + desktop) com backend em Node.js e PostgreSQL.

## Estrutura
- base/: padrões, premissas, etapas
- app/api/: backend
- app/mobile/: Flutter app
- app/desktop/: Flutter desktop

## Como rodar localmente (dev)
1. `docker-compose up -d` (Postgres + Redis opcional)
2. `cd app/api && npm install && npm run dev`
3. `cd app/mobile && flutter run`

## Pipelines
Branches: `develop` (dev), `staging` (hml), `main` (prd).
CI: lint, unit tests, coverage >= 75%, build artefato.
CD: deploy dev → hml (manual approval) → prd (canary/blue-green opcional).