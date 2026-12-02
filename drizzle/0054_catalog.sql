-- Catalogul unic (Daniel, 02.12.2026, Etapa 1 din arhitectura de marketplace): câteva coloane la produsele care există deja, fără
-- tabel nou. Produsele vechi primesc valorile implicite, deci invitațiile, accesoriile și jurnalele merg ca până acum.
-- `offer_type`: digital / serviciu / serviciu_partener. `moments`: momentele de familie în care apare produsul (lista goală =
-- momentele implicite ale categoriei, din cod). `tags`: cuvinte pentru căutare și ghiduri. `bilingual`: perechea de limbi („ro+en”).
-- `partner_org_id`: organizația din CRM care oferă serviciul (gol = Cartea Neamului). `author`: cine a făcut produsul (gol = Daniel).
-- `price_mode`: fix / de_la / la_cerere. `search_plain`: textul de căutare fără diacritice. `featured_until`: pentru promovare (Etapa 2).
ALTER TABLE "shop_product" ADD COLUMN IF NOT EXISTS "offer_type" text DEFAULT 'digital' NOT NULL;--> statement-breakpoint
ALTER TABLE "shop_product" ADD COLUMN IF NOT EXISTS "moments" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "shop_product" ADD COLUMN IF NOT EXISTS "tags" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "shop_product" ADD COLUMN IF NOT EXISTS "bilingual" text;--> statement-breakpoint
ALTER TABLE "shop_product" ADD COLUMN IF NOT EXISTS "partner_org_id" text;--> statement-breakpoint
ALTER TABLE "shop_product" ADD COLUMN IF NOT EXISTS "author" text;--> statement-breakpoint
ALTER TABLE "shop_product" ADD COLUMN IF NOT EXISTS "price_mode" text DEFAULT 'fix' NOT NULL;--> statement-breakpoint
ALTER TABLE "shop_product" ADD COLUMN IF NOT EXISTS "search_plain" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "shop_product" ADD COLUMN IF NOT EXISTS "featured_until" timestamp;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "shop_product_offer_idx" ON "shop_product" ("status","offer_type");
