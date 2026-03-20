-- Migration: Allow long image values (URLs or Base64 data URLs)
-- Run this in your Supabase SQL Editor

-- Increase image column capacity for existing tables
ALTER TABLE products
ALTER COLUMN image TYPE TEXT;

ALTER TABLE collections
ALTER COLUMN image TYPE TEXT;

-- Verify changes
SELECT table_name, column_name, data_type, character_maximum_length
FROM information_schema.columns
WHERE table_name IN ('products', 'collections')
  AND column_name = 'image';
