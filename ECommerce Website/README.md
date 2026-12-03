# Sportswear & Lifestyle E-Commerce Website

A responsive, multi-page static e-commerce storefront built using **HTML5** and **CSS3**. Designed for an athletic and lifestyle apparel store, the project features a landing page, product catalog, single-product detail view, and shopping cart interface.

---

## Live Pages & Features

* **Home Page (`index.html`)**
  * Responsive navigation bar with a CSS-only mobile drawer toggle.
  * Two-column hero banner showcasing featured sportswear.
  * Category showcase grid, **Featured Products** (4 items), and **Latest Products** (8 items) with star ratings and INR (`₹`) pricing.
  * Exclusive **Mi Smart Band 4** promotional banner.
  * Customer testimonial cards, grayscale-to-color partner brand logos, and a multi-column footer with app download badges.
* **All Products (`products.html`)**
  * Full 12-item product catalog grid.
  * Sorting filter dropdown (`Default`, `Price`, `Popularity`, `Rating`, `Sale`).
  * Pagination controls (`1`–`4`, `→`).
* **Product Details (`product-details.html`)**
  * High-resolution main product image paired with 4 thumbnail previews.
  * Breadcrumb navigation, size selector (`Small` to `XXL`), quantity input, and **Add to Cart** CTA.
  * Detailed product description and a **Related Products** section.
* **Shopping Cart (`carts.html`)**
  * Itemized cart table displaying product thumbnails, unit prices, quantity inputs, and remove links.
  * Order summary table calculating Subtotal, Tax, and Total alongside a **Proceed to Checkout** button.

---

## Tech Stack

* **HTML5:** Semantic page structure across 4 linked views.
* **CSS3:** Flexbox layouts, native CSS nesting, hover transitions, custom underlines, and responsive media queries (`800px` tablet/mobile navigation and `600px` single-column stacking).
* **Typography:** [Google Fonts – Roboto](https://fonts.google.com/specimen/Roboto).

---

## Folder Structure

```text
ECommerce Website/
├── index.html            # Main landing page
├── products.html         # Complete product catalog
├── product-details.html  # Single product view
├── carts.html            # Shopping cart & checkout summary
├── style.css             # Shared responsive stylesheet
└── images/               # Product photos, icons, banners, and brand logos