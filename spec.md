# Raju Lassi & Mithai Shop

## Current State
New project — no existing code.

## Requested Changes (Diff)

### Add
- Full customer-facing website for a local Indian sweets and lassi shop
- Product catalog with categories: Lassi, Mithai, Snacks
- Shopping cart system (add/remove/update quantity)
- Checkout page (name, phone, address, delivery/pickup, COD payment)
- Order confirmation page with order ID and estimated time
- Admin panel with secure login (role-based)
- Admin dashboard: total orders, revenue, pending orders
- Admin order management: view all orders, update status (Pending/Preparing/Out for Delivery/Delivered)
- Admin product management: add, edit, delete products
- Admin category management
- WhatsApp order notification button
- Call button
- Google Maps location embed
- Realistic seed data for products (lassi, mithai, snacks)

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Select `authorization` and `blob-storage` Caffeine components
2. Generate Motoko backend with:
   - Product CRUD (name, description, price, category, imageUrl, available)
   - Category CRUD
   - Order management (create order, update status, list orders)
   - Role-based access: admin vs customer
   - Seed data for realistic products
3. Frontend pages:
   - Homepage with hero banner, popular items, CTA
   - Products listing page with category filter
   - Cart (drawer/page)
   - Checkout page
   - Order confirmation page
   - Admin login
   - Admin dashboard
   - Admin orders management
   - Admin products management
   - Admin categories management
4. Warm Indian color palette: orange, cream, gold
5. Mobile-first responsive design (Zomato/Swiggy inspired)
