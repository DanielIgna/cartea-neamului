-- Asistentul de creare a arborelui (Daniel, 03.12.2026): unde a rămas fiecare om (pasul și spița aleasă) și pistele de verificat.
-- Pistele se folosesc din Etapa 2; tabelul vine acum, ca să nu mai fie nevoie de încă o migrare.
CREATE TABLE IF NOT EXISTS "asistent_sesiune" (
  "user_id" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "tree_id" uuid NOT NULL REFERENCES "tree"("id") ON DELETE CASCADE,
  "step" integer NOT NULL DEFAULT 1,
  "focus" text NOT NULL DEFAULT 'tata',
  "answers" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "created_at" timestamp NOT NULL DEFAULT now(),
  "updated_at" timestamp NOT NULL DEFAULT now(),
  CONSTRAINT "asistent_sesiune_pk" PRIMARY KEY ("user_id", "tree_id")
);--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "pista" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "tree_id" uuid NOT NULL REFERENCES "tree"("id") ON DELETE CASCADE,
  "person_id" uuid REFERENCES "person"("id") ON DELETE CASCADE,
  "kind" text NOT NULL,
  "text" text NOT NULL,
  "status" text NOT NULL DEFAULT 'de-verificat',
  "rule" text,
  "proposed" jsonb,
  "document_id" uuid,
  "memory_id" uuid,
  "created_by" text REFERENCES "user"("id") ON DELETE SET NULL,
  "confirmed_by" text REFERENCES "user"("id") ON DELETE SET NULL,
  "confirmed_at" timestamp,
  "created_at" timestamp NOT NULL DEFAULT now(),
  "updated_at" timestamp NOT NULL DEFAULT now()
);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "pista_tree_idx" ON "pista" ("tree_id", "status");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "pista_person_idx" ON "pista" ("person_id");
