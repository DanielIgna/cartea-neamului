-- CRM (Daniel, 03.12.2026): un email automat de la Google („Contul tău Google”, setările de istoric Căutare/Play) a intrat ca
-- „răspuns” al unei asociații cu site pe Google Sites. Scoatem răspunsurile de acest fel și ce au schimbat ele (statusul „a răspuns”,
-- data răspunsului pe trimitere, sarcina „Răspunde”). De acum expeditorii automați nu mai sunt potriviți cu organizații.
UPDATE "crm_organizations" o SET "status" = CASE
    WHEN EXISTS (SELECT 1 FROM "crm_activities" a WHERE a."organization_id" = o."id" AND a."tip" = 'email_trimis')
      OR EXISTS (SELECT 1 FROM "crm_sends" s WHERE s."organization_id" = o."id") THEN 'contactat' ELSE 'nou' END,
  "updated_at" = now()
  WHERE o."status" IN ('a_raspuns', 'interesat')
    AND EXISTS (SELECT 1 FROM "crm_activities" f WHERE f."organization_id" = o."id" AND f."tip" = 'raspuns' AND f."external_id" LIKE 'ingest:gmail:%' AND (coalesce(f."rezumat", '') ILIKE '%Contul tău Google%' OR coalesce(f."rezumat", '') ILIKE '%Contul tau Google%' OR coalesce(f."rezumat", '') ILIKE '%your Google Account%' OR coalesce(f."rezumat", '') ILIKE '%Istoricul din serviciile de Căutare%'))
    AND NOT EXISTS (SELECT 1 FROM "crm_activities" r WHERE r."organization_id" = o."id" AND r."tip" = 'raspuns' AND NOT (r."tip" = 'raspuns' AND r."external_id" LIKE 'ingest:gmail:%' AND (coalesce(r."rezumat", '') ILIKE '%Contul tău Google%' OR coalesce(r."rezumat", '') ILIKE '%Contul tau Google%' OR coalesce(r."rezumat", '') ILIKE '%your Google Account%' OR coalesce(r."rezumat", '') ILIKE '%Istoricul din serviciile de Căutare%')));
--> statement-breakpoint
UPDATE "crm_sends" s SET "replied_at" = NULL
  WHERE s."replied_at" IS NOT NULL
    AND EXISTS (SELECT 1 FROM "crm_activities" f WHERE f."organization_id" = s."organization_id" AND f."tip" = 'raspuns' AND f."external_id" LIKE 'ingest:gmail:%' AND (coalesce(f."rezumat", '') ILIKE '%Contul tău Google%' OR coalesce(f."rezumat", '') ILIKE '%Contul tau Google%' OR coalesce(f."rezumat", '') ILIKE '%your Google Account%' OR coalesce(f."rezumat", '') ILIKE '%Istoricul din serviciile de Căutare%'))
    AND NOT EXISTS (SELECT 1 FROM "crm_activities" r WHERE r."organization_id" = s."organization_id" AND r."tip" = 'raspuns' AND NOT (r."tip" = 'raspuns' AND r."external_id" LIKE 'ingest:gmail:%' AND (coalesce(r."rezumat", '') ILIKE '%Contul tău Google%' OR coalesce(r."rezumat", '') ILIKE '%Contul tau Google%' OR coalesce(r."rezumat", '') ILIKE '%your Google Account%' OR coalesce(r."rezumat", '') ILIKE '%Istoricul din serviciile de Căutare%')));
--> statement-breakpoint
DELETE FROM "crm_tasks" t USING "crm_activities" f WHERE t."dedupe_key" = 'raspuns:' || f."external_id" AND f."tip" = 'raspuns' AND f."external_id" LIKE 'ingest:gmail:%' AND (coalesce(f."rezumat", '') ILIKE '%Contul tău Google%' OR coalesce(f."rezumat", '') ILIKE '%Contul tau Google%' OR coalesce(f."rezumat", '') ILIKE '%your Google Account%' OR coalesce(f."rezumat", '') ILIKE '%Istoricul din serviciile de Căutare%');
--> statement-breakpoint
DELETE FROM "crm_activities" f WHERE f."tip" = 'raspuns' AND f."external_id" LIKE 'ingest:gmail:%' AND (coalesce(f."rezumat", '') ILIKE '%Contul tău Google%' OR coalesce(f."rezumat", '') ILIKE '%Contul tau Google%' OR coalesce(f."rezumat", '') ILIKE '%your Google Account%' OR coalesce(f."rezumat", '') ILIKE '%Istoricul din serviciile de Căutare%');
