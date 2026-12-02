-- Pachetul de nuntă (Daniel, 02.12.2026): mirii cumpără, fără cont, un pachet de coduri Basic pe 1 an pentru familiile invitate.
-- Codurile sunt coduri de activare obișnuite (activation_code, sursa „nunta”, /activare), legate de pachet și cu termen de
-- activare (expires_at = 90 de zile după nuntă). Un cod vechi are expires_at gol = fără termen, ca până acum.
ALTER TABLE "activation_code" ADD COLUMN IF NOT EXISTS "expires_at" timestamp;--> statement-breakpoint
ALTER TABLE "activation_code" ADD COLUMN IF NOT EXISTS "bundle_id" text;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "activation_code_bundle_idx" ON "activation_code" ("bundle_id");--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "wedding_bundle" (
  "id" text PRIMARY KEY NOT NULL,
  "token_hash" text NOT NULL,
  "email" text NOT NULL,
  "locale" text NOT NULL DEFAULT 'ro',
  "size" integer NOT NULL,
  "amount" integer NOT NULL,
  "currency" text NOT NULL,
  "couple" text NOT NULL DEFAULT '',
  "event_date" date NOT NULL,
  "message" text NOT NULL DEFAULT '',
  "card_lang" text NOT NULL DEFAULT 'ro',
  "lot" text,
  "codes_expire_at" timestamp NOT NULL,
  "partner_id" uuid REFERENCES "partners"("id") ON DELETE SET NULL,
  "commission_pct" numeric(5,2),
  "emails_sent" integer NOT NULL DEFAULT 0,
  "last_email_at" timestamp,
  "created_at" timestamp NOT NULL DEFAULT now(),
  "updated_at" timestamp NOT NULL DEFAULT now()
);--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "wedding_bundle_token_idx" ON "wedding_bundle" ("token_hash");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "wedding_bundle_created_idx" ON "wedding_bundle" ("created_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "wedding_bundle_partner_idx" ON "wedding_bundle" ("partner_id", "created_at");
