-- Migration: Convert product type values to beauty domain and enforce new check
-- Run this in your Supabase SQL Editor

ALTER TABLE products
DROP CONSTRAINT IF EXISTS products_type_check;

-- Map legacy fashion values to beauty-friendly values before adding strict check
UPDATE products
SET type = CASE type
  WHEN 'dress' THEN 'cleanser'
  WHEN 'jacket' THEN 'serum'
  WHEN 'tshirt' THEN 'haircare'
  WHEN 'handbag' THEN 'fragrance'
  WHEN 'suit' THEN 'moisturizer'
  WHEN 'shoes' THEN 'accessory'
  WHEN 'accessories' THEN 'accessory'
  WHEN 'bodycare' THEN 'moisturizer'
  ELSE 'makeup'
END;

ALTER TABLE products
ADD CONSTRAINT products_type_check
CHECK (type IN ('cleanser', 'serum', 'moisturizer', 'sunscreen', 'toner', 'mask', 'makeup', 'fragrance', 'haircare', 'accessory'));

-- Optional: verify values after migration
SELECT type, COUNT(*)
FROM products
GROUP BY type
ORDER BY type;
