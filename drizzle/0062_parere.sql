-- Părerea celor care n-au plătit (09.12.2026): răspunsurile de pe /parere, văzute în Admin → Părerea neplătitorilor.
CREATE TABLE IF NOT EXISTS "parere" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"reason" text NOT NULL,
	"message" text,
	"locale" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "parere" ADD CONSTRAINT "parere_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "parere_user_idx" ON "parere" USING btree ("user_id","created_at");
