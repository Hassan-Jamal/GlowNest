-- Migration: Enforce beauty-only category values
-- Run this in your Supabase SQL Editor

UPDATE products
SET category = 'skincare'
WHERE category NOT IN ('skincare', 'makeup', 'haircare', 'fragrance');

ALTER TABLE products
DROP CONSTRAINT IF EXISTS products_category_check;

ALTER TABLE products
ADD CONSTRAINT products_category_check
CHECK (category IN ('skincare', 'makeup', 'haircare', 'fragrance'));

-- Verify current constraint definition
SELECT conname AS constraint_name, pg_get_constraintdef(oid) AS definition
FROM pg_constraint
WHERE conname = 'products_category_check';
