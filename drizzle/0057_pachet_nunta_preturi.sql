-- Prețurile noi ale pachetului de nuntă (Daniel, 02.12.2026 seara): 449 / 749 / 1.089 lei, 90 / 150 / 220 €. Prețurile salvate din
-- Admin (dacă există) se șterg, ca să se aplice valorile implicite noi din cod; comutatorul rămâne cum era.
UPDATE "app_setting" SET "value" = "value" - 'prices' WHERE "key" = 'pachet_nunta';
