-- Migration: Add SEO fields to products table
-- Run this in your Supabase SQL Editor

-- Add SEO columns to products table
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS meta_title VARCHAR(100),
ADD COLUMN IF NOT EXISTS meta_description VARCHAR(200),
ADD COLUMN IF NOT EXISTS meta_keywords TEXT,
ADD COLUMN IF NOT EXISTS og_title VARCHAR(150),
ADD COLUMN IF NOT EXISTS og_description VARCHAR(250);

-- Add comments to explain each field
COMMENT ON COLUMN products.meta_title IS 'SEO meta title for search engines (50-60 chars recommended)';
COMMENT ON COLUMN products.meta_description IS 'SEO meta description for search results (150-160 chars recommended)';
COMMENT ON COLUMN products.meta_keywords IS 'SEO keywords, comma separated';
COMMENT ON COLUMN products.og_title IS 'Open Graph title for social media sharing';
COMMENT ON COLUMN products.og_description IS 'Open Graph description for social media sharing';

-- Optional: Create an index for faster SEO-based queries
CREATE INDEX IF NOT EXISTS idx_products_meta_title ON products(meta_title);

-- Verify the columns were added
SELECT column_name, data_type, character_maximum_length 
FROM information_schema.columns 
WHERE table_name = 'products' 
AND column_name IN ('meta_title', 'meta_description', 'meta_keywords', 'og_title', 'og_description');

