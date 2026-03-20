-- Database Migration Script for StyleZone Fashion Store
-- Run this in your Supabase SQL Editor

-- Step 1: Update the products table to support new fashion categories and types
ALTER TABLE products 
DROP CONSTRAINT IF EXISTS products_category_check;

ALTER TABLE products 
ADD CONSTRAINT products_category_check 
CHECK (category IN ('skincare', 'makeup', 'haircare', 'fragrance'));

ALTER TABLE products 
DROP CONSTRAINT IF EXISTS products_type_check;

ALTER TABLE products 
ADD CONSTRAINT products_type_check 
CHECK (type IN ('cleanser', 'serum', 'moisturizer', 'sunscreen', 'toner', 'mask', 'makeup', 'fragrance', 'haircare', 'accessory'));

-- Step 2: Update the collections table to support new types
ALTER TABLE collections 
DROP CONSTRAINT IF EXISTS collections_type_check;

ALTER TABLE collections 
ADD CONSTRAINT collections_type_check 
CHECK (type IN ('dress', 'jacket', 'tshirt', 'handbag', 'suit', 'shoes', 'accessories', 'seasonal'));

-- Step 3: Update the default sizes array for fashion products
ALTER TABLE products 
ALTER COLUMN sizes SET DEFAULT ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'];

-- Step 4: Clear existing data (optional - only if you want to start fresh)
-- DELETE FROM products;
-- DELETE FROM collections;

-- Step 5: Insert new fashion collections
INSERT INTO collections (name, description, image, type, product_count) VALUES
('Summer Collection', 'Light and breezy garments perfect for summer', '/summer-collection.jpg', 'dress', 0),
('Casual Wear', 'Comfortable everyday clothing for all occasions', '/casual-wear.jpg', 'jacket', 0),
('Kids Casual', 'Fun and comfortable clothing for active kids', '/kids-casual.jpg', 'tshirt', 0),
('Luxury Accessories', 'Premium handbags and fashion accessories', '/luxury-accessories.jpg', 'handbag', 0),
('Formal Wear', 'Elegant suits and formal attire', '/formal-wear.jpg', 'suit', 0),
('Footwear', 'Stylish and comfortable shoes for every occasion', '/footwear.jpg', 'shoes', 0),
('Seasonal Collection', 'Latest fashion trends and seasonal styles', '/seasonal-collection.jpg', 'seasonal', 0)
ON CONFLICT (name) DO NOTHING;

-- Step 6: Insert sample fashion products
INSERT INTO products (name, description, price, image, category, collection, type, in_stock, sizes, colors) VALUES
('Elegant Summer Dress', 'Flowing midi dress with delicate floral print, perfect for summer occasions', 4500.00, '/elegant-summer-dress.jpg', 'women', 'Summer Collection', 'dress', true, ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['White', 'Navy', 'Pink']),
('Classic Denim Jacket', 'Timeless denim jacket with vintage wash and modern fit', 3500.00, '/classic-denim-jacket.jpg', 'men', 'Casual Wear', 'jacket', true, ARRAY['S', 'M', 'L', 'XL', 'XXL'], ARRAY['Blue', 'Black', 'Light Blue']),
('Kids Playful T-Shirt', 'Comfortable cotton t-shirt with fun graphics for active kids', 1200.00, '/kids-playful-tshirt.jpg', 'kids', 'Kids Casual', 'tshirt', true, ARRAY['2Y', '4Y', '6Y', '8Y', '10Y'], ARRAY['Red', 'Blue', 'Green', 'Yellow']),
('Luxury Leather Handbag', 'Premium leather handbag with gold hardware and spacious interior', 8500.00, '/luxury-leather-handbag.jpg', 'accessories', 'Luxury Accessories', 'handbag', true, ARRAY['One Size'], ARRAY['Black', 'Brown', 'Tan']),
('Formal Business Suit', 'Sharp tailored suit perfect for professional occasions', 12000.00, '/formal-business-suit.jpg', 'men', 'Formal Wear', 'suit', true, ARRAY['S', 'M', 'L', 'XL', 'XXL'], ARRAY['Navy', 'Black', 'Charcoal']),
('Trendy Sneakers', 'Comfortable and stylish sneakers for everyday wear', 3200.00, '/trendy-sneakers.jpg', 'accessories', 'Footwear', 'shoes', true, ARRAY['6', '7', '8', '9', '10', '11'], ARRAY['White', 'Black', 'Gray'])
ON CONFLICT (id) DO NOTHING;

-- Step 7: Update product counts in collections
UPDATE collections SET product_count = (
    SELECT COUNT(*) FROM products WHERE collection = collections.name
);

-- Step 8: Update admin email (optional)
UPDATE admins SET email = 'admin@stylezone.com' WHERE email = 'admin@glamourcosmetics.com';

-- Verification queries (run these to check if everything worked)
SELECT 'Products count:' as info, COUNT(*) as count FROM products;
SELECT 'Collections count:' as info, COUNT(*) as count FROM collections;
SELECT 'Product types:' as info, array_agg(DISTINCT type) as types FROM products;
SELECT 'Product categories:' as info, array_agg(DISTINCT category) as categories FROM products;
