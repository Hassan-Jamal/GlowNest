-- Migration: Add slug column to products table for SEO-friendly URLs
-- Run this SQL in Supabase SQL Editor if you already have products table without slug

-- Add slug column to products table
ALTER TABLE products ADD COLUMN IF NOT EXISTS slug VARCHAR(255);

-- Create index for faster slug lookups
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);

-- Generate slugs for existing products based on their names
-- This uses PostgreSQL regex to create URL-friendly slugs
UPDATE products 
SET slug = LOWER(
  REGEXP_REPLACE(
    REGEXP_REPLACE(name, '[^a-zA-Z0-9\s-]', '', 'g'),
    '\s+', '-', 'g'
  )
)
WHERE slug IS NULL OR slug = '';

-- Handle duplicate slugs by appending numbers
DO $$
DECLARE
    rec RECORD;
    new_slug VARCHAR(255);
    counter INTEGER;
BEGIN
    FOR rec IN 
        SELECT id, slug 
        FROM products 
        WHERE slug IN (
            SELECT slug 
            FROM products 
            GROUP BY slug 
            HAVING COUNT(*) > 1
        )
        ORDER BY created_at
    LOOP
        counter := 1;
        new_slug := rec.slug;
        
        WHILE EXISTS (SELECT 1 FROM products WHERE slug = new_slug AND id != rec.id) LOOP
            new_slug := rec.slug || '-' || counter;
            counter := counter + 1;
        END LOOP;
        
        UPDATE products SET slug = new_slug WHERE id = rec.id;
    END LOOP;
END $$;

-- Make slug UNIQUE and NOT NULL (after handling duplicates)
ALTER TABLE products ALTER COLUMN slug SET NOT NULL;
ALTER TABLE products ADD CONSTRAINT products_slug_unique UNIQUE (slug);
