-- Interesul pentru catalog, numărat anonim (Daniel, 02.12.2026, Etapa 2 din arhitectura de marketplace). Aceeași regulă ca la
-- vizite: fără cookie-uri, vizitatorul e amprenta zilei din Analiză. Rândurile brute se șterg după 90 de zile; totalurile pe zi
-- rămân 13 luni. Textele căutate se păstrează simplificate (fără diacritice, fără cifre lungi, fără adrese de email).
CREATE TABLE IF NOT EXISTS "catalog_event" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "at" timestamp DEFAULT now() NOT NULL,
  "day" date NOT NULL,
  "visitor" text NOT NULL,
  "type" text NOT NULL,
  "item_ref" text,
  "placement" text,
  "query" text,
  "results" integer,
  "amount" integer,
  "currency" text,
  "source" text,
  "locale" text,
  "country" text,
  "logged" boolean DEFAULT false NOT NULL
);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "catalog_event_day_idx" ON "catalog_event" ("day","type");--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "catalog_stats_day" (
  "day" date NOT NULL,
  "item_ref" text NOT NULL,
  "views" integer DEFAULT 0 NOT NULL,
  "list_views" integer DEFAULT 0 NOT NULL,
  "saves" integer DEFAULT 0 NOT NULL,
  "checkouts" integer DEFAULT 0 NOT NULL,
  "purchases" integer DEFAULT 0 NOT NULL,
  "outbound" integer DEFAULT 0 NOT NULL,
  "leads" integer DEFAULT 0 NOT NULL,
  "visitors" integer DEFAULT 0 NOT NULL,
  CONSTRAINT "catalog_stats_day_pk" PRIMARY KEY("day","item_ref")
);--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "search_stats_day" (
  "day" date NOT NULL,
  "query" text NOT NULL,
  "searches" integer DEFAULT 0 NOT NULL,
  "zero" integer DEFAULT 0 NOT NULL,
  CONSTRAINT "search_stats_day_pk" PRIMARY KEY("day","query")
);
