# Relacionamentos — Fase 2

```mermaid
erDiagram
  AUTH_USERS ||--o| ADMIN_PROFILES : "id / CASCADE"
  AUTH_USERS ||--o{ USER_ROLES : "user_id / CASCADE"
  WHATSAPP_GROUPS ||--o{ GROUP_MEMBER_SNAPSHOTS : "group_id / RESTRICT"
  WHATSAPP_GROUPS ||--o{ SOCIAL_PROOF_EVENTS : "group_id / RESTRICT"
  MARKETPLACES ||--o{ FEATURED_OFFERS : "marketplace_id / RESTRICT"
  WHATSAPP_GROUPS |o--o{ ANALYTICS_EVENTS : "group_id / SET NULL"
  FEATURED_OFFERS |o--o{ ANALYTICS_EVENTS : "offer_id / SET NULL"
  ADMIN_PROFILES |o--o{ GROUP_MEMBER_SNAPSHOTS : "recorded_by / SET NULL"
  ADMIN_PROFILES |o--o{ SOCIAL_PROOF_EVENTS : "created_by / SET NULL"
  ADMIN_PROFILES |o--o{ LANDING_PAGE_SETTINGS : "updated_by / SET NULL"
  ADMIN_PROFILES |o--o{ AUDIT_LOGS : "actor_id / SET NULL"
```

Apenas perfis/papéis acompanham exclusão de Auth. Grupos e marketplaces com histórico não podem ser excluídos enquanto referenciados; priorizar arquivamento. Exclusão de perfis não remove auditoria nem histórico operacional. Nenhum cascade indiscriminado. `showcase_products` e `marketing_campaigns` permanecem independentes. `audit_logs.entity_id` é referência polimórfica, sem FK para múltiplas entidades.
