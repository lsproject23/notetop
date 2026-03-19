# Premissas do MVP - notetop

- Usuário pode criar, editar, apagar e listar notas.
- Autenticação básica via JWT.
- Sincronização simples: notas armazenadas no servidor.
- Offline: leitura local; escrita sincroniza quando online (opcional fase 2).
- SLAs: tempo de resposta API < 500ms para endpoints críticos.
- Escopo inicial: Android, iOS, Desktop (Windows/macOS).