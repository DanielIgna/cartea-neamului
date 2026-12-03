-- Asistentul arborelui, Etapa 2 (03.12.2026): de unde vine confirmarea unei piste („de la tanti Lenuța”, „certificatul de naștere”).
ALTER TABLE "pista" ADD COLUMN IF NOT EXISTS "dovada" text;
