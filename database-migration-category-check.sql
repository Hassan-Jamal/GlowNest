-- Migration: Allow both legacy and beauty category values
-- Run this in your Supabase SQL Editor

ALTER TABLE products
DROP CONSTRAINT IF EXISTS products_category_check;

ALTER TABLE products
ADD CONSTRAINT products_category_check
CHECK (category IN ('women', 'men', 'kids', 'accessories', 'skincare', 'makeup', 'haircare', 'fragrance'));

-- Verify current constraint definition
SELECT conname AS constraint_name, pg_get_constraintdef(oid) AS definition
FROM pg_constraint
WHERE conname = 'products_category_check';
