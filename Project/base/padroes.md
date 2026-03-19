# Padrões de Projeto - notetop

## Commits
- Use Conventional Commits: feat, fix, chore, docs, refactor, test.

## Branching
- develop (dev), staging (hml), main (prd)
- feature/*, hotfix/*

## Linting / Formatting
- Backend: ESLint + Prettier
- Flutter: `flutter format` + `dart analyze`

## Versionamento
- SemVer: MAJOR.MINOR.PATCH

## Testes
- Unit: Jest (Node) / flutter_test
- Integration: testes de API com banco em container
- E2E: Cypress (web) ou integration_test (Flutter)
- Cobertura mínima: **75%**

## Segurança
- SAST em PRs (ex.: GitHub CodeQL)
- Dependabot para libs