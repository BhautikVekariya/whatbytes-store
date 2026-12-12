Whatbytes Store

Product listing, product detail and cart pages built for the Whatbytes Frontend Developer Intern assignment.

Live demo: ADD_VERCEL_URL

Tech stack
Next.js (App Router) + TypeScript
Tailwind CSS
lucide-react icons
React Context for cart state, persisted in localStorage
Features
Responsive layout: 3 columns on desktop, 2 on tablet, 1 on mobile
Category, price range and brand filters
Search with string matching
URL-based filters, e.g. /?category=electronics&price=0-500&brand=sonic&q=watch
Product detail page at /product/[id] with quantity selector
Cart page: update quantity, remove item, total price
Cart badge in the header; cart survives page reloads
"No products found" state
Getting started
bash
npm install
npm run dev

Open http://localhost:3000

Project structure
app/            routes: / , /product/[id], /cart
components/     Header, Footer, Listing, Details, Cart (context), Stars
lib/products.ts product data and filter options
public/products product images
Author

Bhautik Vekariya, GitHub
