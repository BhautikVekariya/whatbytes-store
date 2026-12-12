set -e
git init -b main
c(){ m="$1"; shift; git add "$@"; git commit -m "$m"; }
c "chore: setup Next.js and Tailwind" package*.json tsconfig.json postcss.config.js tailwind.config.js .gitignore app/globals.css
c "feat: product data and images" lib public
c "feat: cart context with localStorage" components/Cart.tsx
c "feat: header, footer, layout" components/Header.tsx components/Footer.tsx app/layout.tsx
c "feat: product listing and URL filters" components/Listing.tsx components/Stars.tsx app/page.tsx
c "feat: product detail page" components/Details.tsx app/product
c "feat: cart page" app/cart
c "docs: add README" README.md
rm commit.sh
