# Etapas do MVP - notetop

1. Infra local: docker-compose com Postgres
   - Critério: DB acessível e migrations aplicadas

2. API básica (v1)
   - Endpoints: /v1/auth, /v1/notes (CRUD)
   - Critério: testes unit + integração; OpenAPI disponível

3. Mobile app (Flutter)
   - Tela: login, lista de notas, editor
   - Critério: autentica e consome API

4. Desktop (Flutter Desktop)
   - Reaproveitar UI do mobile
   - Critério: build desktop funcional

5. Pipelines CI/CD
   - PR pipeline: lint + unit tests + coverage >= 75%
   - Deploy dev automático; hml com aprovação; prd com aprovação final

6. Testes E2E
   - Fluxo: criar nota → editar → deletar
   - Critério: testes rodando em HML