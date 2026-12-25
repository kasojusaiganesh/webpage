(() => {
      "use strict";

      const STORAGE = {
        customer: "sathshopsy.customer",
        cart: "sathshopsy.cart",
        wishlist: "sathshopsy.wishlist",
        orders: "sathshopsy.orders"
      };
      const categories = [
        ["Furniture", "🪑"], ["Books", "📚"], ["Cosmetics", "🧴"], ["Fashion", "👗"],
        ["Kitchen Utensils", "🍳"], ["Electronics", "🎧"], ["Home Decor", "🪴"], ["Toys", "🧸"],
        ["Sports", "⚽"], ["Grocery", "🥑"], ["Accessories", "👜"], ["Stationery", "✏️"]
      ];
      const products = [
        { id: "p01", name: "Cloud Lounge Accent Chair", category: "Furniture", price: 4299, oldPrice: 5699, rating: 4.8, emoji: "🪑", tone: "#f5efff", sections: ["trending", "recommended"], description: "A cozy, contemporary accent chair with a soft-touch finish. A lovely addition to your reading corner or living room." },
        { id: "p02", name: "The Little Book of Calm", category: "Books", price: 399, oldPrice: 499, rating: 4.7, emoji: "📘", tone: "#edf5ff", sections: ["bestsellers", "recommended"], description: "A thoughtful collection of simple ideas to bring a little more calm and clarity to everyday life." },
        { id: "p03", name: "Dew Drop Face Serum", category: "Cosmetics", price: 649, oldPrice: 899, rating: 4.6, emoji: "🧴", tone: "#fff1f3", sections: ["trending", "offers"], description: "A lightweight daily serum for a fresh, hydrated glow. Gentle-feeling care for your everyday routine." },
        { id: "p04", name: "Everyday Linen Shirt", category: "Fashion", price: 1199, oldPrice: 1599, rating: 4.5, emoji: "👕", tone: "#fff7e6", sections: ["new", "recommended"], description: "Easy, breathable linen-blend style made for relaxed days and effortless layering." },
        { id: "p05", name: "Ceramic Pour-Over Set", category: "Kitchen Utensils", price: 899, oldPrice: 1199, rating: 4.8, emoji: "☕", tone: "#f1f0ff", sections: ["bestsellers", "trending"], description: "Make your morning ritual special with this smooth ceramic pour-over dripper and matching cup." },
        { id: "p06", name: "Studio Wireless Headphones", category: "Electronics", price: 2499, oldPrice: 3299, rating: 4.7, emoji: "🎧", tone: "#eaf7f5", sections: ["trending", "offers"], description: "Comfortable wireless listening with a clean, balanced sound for work, travel, and downtime." },
        { id: "p07", name: "Little Fern Planter", category: "Home Decor", price: 549, oldPrice: 749, rating: 4.4, emoji: "🪴", tone: "#eef8ed", sections: ["new", "recommended"], description: "A cheerful ceramic planter that brings a touch of green to a desk, shelf, or sunny windowsill." },
        { id: "p08", name: "Soft Bear Plush Toy", category: "Toys", price: 699, oldPrice: 899, rating: 4.9, emoji: "🧸", tone: "#fff1e9", sections: ["bestsellers", "new"], description: "Extra cuddly, super soft, and ready to become a favorite companion for little ones." },
        { id: "p09", name: "FlexFit Yoga Mat", category: "Sports", price: 999, oldPrice: 1399, rating: 4.6, emoji: "🧘", tone: "#eef2ff", sections: ["trending", "offers"], description: "A supportive, grippy yoga mat designed to make stretching and daily movement feel comfortable." },
        { id: "p10", name: "Harvest Honey Jar", category: "Grocery", price: 349, oldPrice: 425, rating: 4.8, emoji: "🍯", tone: "#fff6dc", sections: ["bestsellers", "offers"], description: "A golden pantry favorite with a naturally rich sweetness. Lovely in tea, breakfast, and baking." },
        { id: "p11", name: "Mini Everyday Crossbody", category: "Accessories", price: 1499, oldPrice: 1999, rating: 4.5, emoji: "👜", tone: "#fff0f2", sections: ["new", "trending"], description: "A compact, versatile crossbody bag with room for all your everyday essentials." },
        { id: "p12", name: "Pastel Desk Set", category: "Stationery", price: 299, oldPrice: 399, rating: 4.6, emoji: "✏️", tone: "#f1efff", sections: ["recommended", "offers"], description: "Bring a little color to your desk with a handy set of smooth-writing pastel stationery." },
        { id: "p13", name: "Oak Nesting Side Tables", category: "Furniture", price: 2799, oldPrice: 3499, rating: 4.5, emoji: "🪵", tone: "#fff4e8", sections: ["new", "offers"], description: "Space-saving nesting tables with a warm oak look for flexible, everyday living." },
        { id: "p14", name: "Weekend Reads: Vol. 1", category: "Books", price: 525, oldPrice: 650, rating: 4.8, emoji: "📖", tone: "#eef7ff", sections: ["new", "trending"], description: "A page-turning collection of stories to enjoy with a cup of tea and a quiet afternoon." },
        { id: "p15", name: "Petal Tint Lip Balm", category: "Cosmetics", price: 299, oldPrice: 399, rating: 4.4, emoji: "💄", tone: "#fff0f2", sections: ["bestsellers", "recommended"], description: "A soft wash of color and a comfortable finish for a simple, fuss-free everyday look." },
        { id: "p16", name: "Canvas Weekend Sneakers", category: "Fashion", price: 1899, oldPrice: 2399, rating: 4.6, emoji: "👟", tone: "#f1f4ff", sections: ["bestsellers", "offers"], description: "A timeless low-profile canvas sneaker made for easy weekend plans and all-day comfort." },
        { id: "p17", name: "Bamboo Serving Board", category: "Kitchen Utensils", price: 749, oldPrice: 999, rating: 4.7, emoji: "🥣", tone: "#fff6e8", sections: ["new", "recommended"], description: "A sturdy bamboo board for serving, prepping, or bringing a little natural texture to your kitchen." },
        { id: "p18", name: "Pocket Bluetooth Speaker", category: "Electronics", price: 1599, oldPrice: 2199, rating: 4.5, emoji: "🔊", tone: "#eff6ff", sections: ["bestsellers", "recommended"], description: "Take your favorite playlists anywhere with this small, easy-to-carry wireless speaker." },
        { id: "p19", name: "Sunset Glass Vase", category: "Home Decor", price: 899, oldPrice: 1199, rating: 4.7, emoji: "🏺", tone: "#fff1ef", sections: ["trending", "offers"], description: "A sculptural glass vase in a warm sunset hue, made to brighten a mantel or dining table." },
        { id: "p20", name: "Build & Bloom Blocks", category: "Toys", price: 849, oldPrice: 1099, rating: 4.8, emoji: "🧩", tone: "#fff6dc", sections: ["new", "recommended"], description: "Colorful, easy-to-hold building blocks that invite hours of imaginative play." },
        { id: "p21", name: "Trail Ready Bottle", category: "Sports", price: 599, oldPrice: 799, rating: 4.6, emoji: "🥤", tone: "#edf8f7", sections: ["bestsellers", "recommended"], description: "A lightweight reusable bottle that keeps you refreshed at the gym, on a walk, or on the go." },
        { id: "p22", name: "Almond Butter, 250g", category: "Grocery", price: 499, oldPrice: 625, rating: 4.7, emoji: "🥜", tone: "#fff5e4", sections: ["new", "trending"], description: "A smooth, satisfying pantry staple for toast, smoothies, and snack-time favorites." },
        { id: "p23", name: "Everyday Silver Hoops", category: "Accessories", price: 799, oldPrice: 1099, rating: 4.5, emoji: "💍", tone: "#f3f0ff", sections: ["bestsellers", "offers"], description: "A polished, lightweight pair of hoops that adds a subtle shine to everyday outfits." },
        { id: "p24", name: "Daily Notes Hardcover Journal", category: "Stationery", price: 449, oldPrice: 599, rating: 4.9, emoji: "📓", tone: "#eef7ff", sections: ["new", "bestsellers"], description: "A lovely hardcover notebook for plans, lists, sketches, and all the ideas worth keeping." }
      ];
      const sectionInfo = [
        ["trending", "Trending Products", "Popular picks customers are loving right now"],
        ["bestsellers", "Best Sellers", "Customer favorites, all in one place"],
        ["new", "New Arrivals", "Fresh finds just added to the collection"],
        ["offers", "Special Offers", "A little something special at lovely prices"],
        ["recommended", "Recommended For You", "Thoughtful picks for your next discovery"]
      ];
      const app = document.getElementById("app");
      const state = {
        customer: readStorage(STORAGE.customer, null),
        cart: readStorage(STORAGE.cart, {}),
        wishlist: readStorage(STORAGE.wishlist, []),
        orders: readStorage(STORAGE.orders, []),
        search: "",
        category: "",
        sort: "featured",
        wishlistOnly: false,
        profileOpen: false,
        authMode: "login",
        coupon: null
      };
      let toastTimer;

      function readStorage(key, fallback) {
        try {
          const value = localStorage.getItem(key);
          return value ? JSON.parse(value) : fallback;
        } catch (error) {
          console.error("Could not read saved shopping data:", error);
          return fallback;
        }
      }

      function save(key, value) {
        try {
          localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
          console.error("Could not save shopping data:", error);
          showToast("Your browser could not save this change.");
        }
      }

      const icon = (name) => {
        const paths = {
          search: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path>',
          heart: '<path d="M20.8 8.7c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z"></path>',
          cart: '<path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle>',
          user: '<path d="M20 21a8 8 0 0 0-16 0"></path><circle cx="12" cy="8" r="4"></circle>',
          bag: '<path d="M5 8h14l1 13H4L5 8Z"></path><path d="M9 9V6a3 3 0 0 1 6 0v3"></path>'
        };
        return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ""}</svg>`;
      };
      const logo = `<a class="brand" href="#" aria-label="Sathshopsy home"><span class="brand-mark"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 9.5h14l-1.1 10H6.1L5 9.5Z" fill="currentColor"/><path d="M9 10V7.2a3 3 0 0 1 6 0V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M9.3 14.2h5.4" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg></span><span>Sath<em>shopsy</em></span></a>`;
      const money = (value) => "₹" + Number(value).toLocaleString("en-IN");
      const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
      const categoryPhotos = {
        "Furniture": "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c",
        "Books": "https://images.unsplash.com/photo-1544947950-fa07a98d237f",
        "Cosmetics": "https://images.unsplash.com/photo-1596462502278-27bfdc403348",
        "Fashion": "https://images.unsplash.com/photo-1521572163474-6864f9cf17d6",
        "Kitchen Utensils": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
        "Electronics": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        "Home Decor": "https://images.unsplash.com/photo-1618220179428-22790b461013",
        "Toys": "https://images.unsplash.com/photo-1559454403-b8fb88521f11",
        "Sports": "https://images.unsplash.com/photo-1592432678016-e910b452f9a2",
        "Grocery": "https://images.unsplash.com/photo-1542838132-92c53300491e",
        "Accessories": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
        "Stationery": "https://images.unsplash.com/photo-1455390582262-044cdead277a"
      };
      const productArt = (product) => {
        const photo = categoryPhotos[product.category];
        return photo ? `${photo}?auto=format&fit=crop&w=600&q=88` : "";
      };
      const cartCount = () => Object.values(state.cart).reduce((sum, quantity) => sum + Number(quantity || 0), 0);
      const productById = (id) => products.find((product) => product.id === id);
      const displayName = () => state.customer && state.customer.name ? state.customer.name : "Shopper";

      function showToast(message) {
        const toast = document.getElementById("toast");
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
      }

      function render() {
        if (!state.customer) {
          renderAuth();
          return;
        }
        renderDashboard();
      }

      function renderAuth() {
        app.innerHTML = `
          <div class="auth-screen">
            <section class="auth-art">
              ${logo}
              <h1>Find everything<br>you <span>love.</span></h1>
              <p>Discover thoughtful finds, everyday favorites, and little things that make life feel lovely.</p>
              <div class="auth-emoji" aria-hidden="true">🛍️ &nbsp; 🌼 &nbsp; ✨</div>
            </section>
            <section class="auth-panel">
              <form class="auth-box" id="auth-form">
                <h2>${state.authMode === "register" ? "Create your account" : "Welcome back"}</h2>
                <p>${state.authMode === "register" ? "Join Sathshopsy and start finding your favorites." : "Sign in to pick up right where you left off."}</p>
                <div class="checkout-fields">
                  ${state.authMode === "register" ? '<div class="form-field"><label for="auth-name">Your name</label><input id="auth-name" name="name" autocomplete="name" placeholder="How should we call you?" required></div>' : ""}
                  <div class="form-field"><label for="auth-email">Email address</label><input id="auth-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required></div>
                  <div class="form-field"><label for="auth-password">Password</label><input id="auth-password" name="password" type="password" autocomplete="${state.authMode === "register" ? "new-password" : "current-password"}" placeholder="Enter your password" minlength="4" required></div>
                </div>
                <button class="primary-button" type="submit">${state.authMode === "register" ? "Create account" : "Sign in"}</button>
                <div class="auth-switch">${state.authMode === "register" ? "Already have an account?" : "New to Sathshopsy?"} <button type="button" id="auth-switch">${state.authMode === "register" ? "Sign in" : "Create an account"}</button></div>
                <p class="auth-note">This storefront demo saves your shopping session on this device. Use any email and password to continue.</p>
              </form>
            </section>
          </div>`;
        document.getElementById("auth-switch").addEventListener("click", () => {
          state.authMode = state.authMode === "register" ? "login" : "register";
          renderAuth();
        });
        document.getElementById("auth-form").addEventListener("submit", (event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const email = String(form.get("email")).trim();
          const name = state.authMode === "register"
            ? String(form.get("name")).trim()
            : (email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()) || "Shopper");
          state.customer = { name, email };
          save(STORAGE.customer, state.customer);
          render();
        });
      }

      function renderDashboard() {
        const name = displayName();
        const currentProducts = getFilteredProducts();
        const hasFilter = Boolean(state.search || state.category || state.wishlistOnly);
        const categoryButtons = categories.map(([category, emoji]) => `
          <button type="button" class="category-pill ${state.category === category ? "selected" : ""}" data-category="${escapeHtml(category)}"><span>${emoji}</span><span>${escapeHtml(category)}</span></button>`).join("");
        const sections = hasFilter
          ? `<section class="product-section"><div class="section-heading"><div><h2>${state.wishlistOnly ? "Your Wishlist" : state.category || "Search Results"}</h2><p>${currentProducts.length ? `${currentProducts.length} lovely find${currentProducts.length === 1 ? "" : "s"} for you` : "Try another search or category"}</p></div></div>${productGrid(currentProducts)}</section>`
          : sectionInfo.map(([key, title, description]) => {
            const items = sortProducts(products.filter((product) => product.sections.includes(key)));
            return `<section class="product-section" id="section-${key}"><div class="section-heading"><div><h2>${title}</h2><p>${description}</p></div><button class="text-button" type="button" data-show-all="${key}">View all →</button></div>${productGrid(items)}</section>`;
          }).join("");

        app.innerHTML = `
          <div class="top-note">A little treat for your first order: <strong>use MANGO15 for 15% off</strong></div>
          <header class="site-header">
            <div class="header-inner">
              ${logo}
              <label class="search-wrap">${icon("search")}<input class="search-input" id="search-input" type="search" placeholder="Search for your favourite products..." value="${escapeHtml(state.search)}" aria-label="Search products"></label>
              <div class="header-actions">
                <button class="icon-button ${state.wishlistOnly ? "active" : ""}" id="wishlist-button" type="button" aria-label="View wishlist" title="Wishlist">${icon("heart")}<span class="count ${state.wishlist.length ? "" : "hidden"}">${state.wishlist.length}</span></button>
                <button class="icon-button" id="cart-button" type="button" aria-label="Open shopping cart" title="Shopping cart">${icon("cart")}<span class="count ${cartCount() ? "" : "hidden"}">${cartCount()}</span></button>
                <div class="profile-wrap">
                  <button class="profile-trigger" id="profile-button" type="button" aria-expanded="${state.profileOpen}"><span class="avatar">${escapeHtml(name.charAt(0).toUpperCase())}</span><span class="profile-copy"><small>Hello,</small><strong>${escapeHtml(name)}</strong></span></button>
                  <div class="profile-menu ${state.profileOpen ? "" : "hidden"}" id="profile-menu">
                    <div class="menu-name"><strong>${escapeHtml(name)}</strong><small>${escapeHtml(state.customer.email || "")}</small></div>
                    <button type="button" id="orders-button">${icon("bag")} &nbsp; My Orders</button>
                    <button type="button" id="logout-button" class="logout">↪ &nbsp; Logout</button>
                  </div>
                </div>
              </div>
            </div>
          </header>
          <main>
            <section class="welcome-row">
              <div class="welcome-copy">
                <p class="eyebrow">Welcome back, ${escapeHtml(name)} · A brighter kind of shopping</p>
                <h1>Hello, <span>Welcome to Sathshopsy!</span></h1>
                <p>Find everything you love, all in one place.</p>
              </div>
              <aside class="promo-card">
                <div class="promo-content"><small>Little joys, lovely prices</small><h2>Make room for<br>something lovely.</h2><button type="button" id="promo-button">Shop special offers</button></div>
                <span class="promo-art" aria-hidden="true">🎁</span>
              </aside>
            </section>
            <section class="category-section">
              <div class="section-heading"><div><h2>Shop by category</h2><p>A little something for every corner of your life</p></div></div>
              <div class="category-list"><button type="button" class="category-pill ${!state.category ? "selected" : ""}" data-category=""><span>✨</span><span>All finds</span></button>${categoryButtons}</div>
            </section>
            <div class="browse-toolbar">
              <h2>${hasFilter ? "Find your next favorite" : "Made for your kind of day"}</h2>
              <div class="browse-controls">
                <select id="sort-select" aria-label="Sort products">
                  <option value="featured" ${state.sort === "featured" ? "selected" : ""}>Sort: Featured</option>
                  <option value="price-low" ${state.sort === "price-low" ? "selected" : ""}>Price: Low to high</option>
                  <option value="price-high" ${state.sort === "price-high" ? "selected" : ""}>Price: High to low</option>
                  <option value="rating" ${state.sort === "rating" ? "selected" : ""}>Top rated</option>
                </select>
                ${hasFilter ? '<button type="button" class="text-button clear-filter" id="clear-filter">Clear filters</button>' : ""}
              </div>
            </div>
            <div class="product-sections">${sections}</div>
          </main>
          <footer class="site-footer"><div class="footer-inner"><span><strong>Sathshopsy</strong> · Find everything you love.</span><span>Thoughtful finds, delivered with a little joy.</span></div></footer>`;
        bindDashboardEvents();
      }

      function getFilteredProducts() {
        let result = products.filter((product) => {
          const matchesQuery = !state.search || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(state.search.toLowerCase());
          const matchesCategory = !state.category || product.category === state.category;
          const matchesWishlist = !state.wishlistOnly || state.wishlist.includes(product.id);
          return matchesQuery && matchesCategory && matchesWishlist;
        });
        return sortProducts(result);
      }

      function sortProducts(items) {
        const result = items.slice();
        if (state.sort === "price-low") result.sort((a, b) => a.price - b.price);
        if (state.sort === "price-high") result.sort((a, b) => b.price - a.price);
        if (state.sort === "rating") result.sort((a, b) => b.rating - a.rating);
        return result;
      }

      function productGrid(items) {
        if (!items.length) return `<div class="empty-state"><strong>Nothing to show just yet</strong><p>Try a different search, category, or wishlist selection.</p></div>`;
        return `<div class="product-grid">${items.map((product) => {
          const discount = Math.round((1 - product.price / product.oldPrice) * 100);
          const saved = state.wishlist.includes(product.id);
          return `<article class="product-card">
            <div class="product-visual" data-detail="${product.id}" style="--art-bg:${product.tone}">
              <span class="discount-tag">${discount}% off</span>
              <button type="button" class="heart-button ${saved ? "is-saved" : ""}" data-wishlist="${product.id}" aria-label="${saved ? "Remove from" : "Add to"} wishlist">${icon("heart")}</button>
              <span class="photo-fallback" aria-hidden="true">${product.emoji}</span>
              <img src="${productArt(product)}" alt="${escapeHtml(product.name)}" loading="lazy" onerror="this.style.display='none'">
            </div>
            <div class="product-info">
              <p class="product-category">${escapeHtml(product.category)}</p>
              <h3 class="product-name" data-detail="${product.id}">${escapeHtml(product.name)}</h3>
              <div class="rating" aria-label="${product.rating} out of 5 stars">★ <span>${product.rating}</span><span>· 128 reviews</span></div>
              <div class="price-row"><span class="price">${money(product.price)}</span><span class="old-price">${money(product.oldPrice)}</span></div>
              <button type="button" class="add-button" data-add="${product.id}">Add to Cart</button>
            </div>
          </article>`;
        }).join("")}</div>`;
      }

      function bindDashboardEvents() {
        const searchInput = document.getElementById("search-input");
        searchInput.addEventListener("input", (event) => {
          state.search = event.target.value.trim();
          state.wishlistOnly = false;
          renderDashboard();
          const input = document.getElementById("search-input");
          input.focus();
          input.setSelectionRange(input.value.length, input.value.length);
        });
        document.getElementById("sort-select").addEventListener("change", (event) => {
          state.sort = event.target.value;
          render();
        });
        app.querySelectorAll("[data-category]").forEach((button) => button.addEventListener("click", () => {
          state.category = button.dataset.category;
          state.wishlistOnly = false;
          render();
        }));
        app.querySelectorAll("[data-add]").forEach((button) => button.addEventListener("click", () => addToCart(button.dataset.add)));
        app.querySelectorAll("[data-wishlist]").forEach((button) => button.addEventListener("click", (event) => {
          event.stopPropagation();
          toggleWishlist(button.dataset.wishlist);
        }));
        app.querySelectorAll("[data-detail]").forEach((element) => element.addEventListener("click", () => openProduct(element.dataset.detail)));
        app.querySelectorAll("[data-show-all]").forEach((button) => button.addEventListener("click", () => {
          state.search = "";
          state.category = "";
          state.wishlistOnly = false;
          renderDashboard();
          document.getElementById("search-input").focus();
        }));
        const clear = document.getElementById("clear-filter");
        if (clear) clear.addEventListener("click", () => {
          state.search = "";
          state.category = "";
          state.wishlistOnly = false;
          render();
        });
        document.getElementById("wishlist-button").addEventListener("click", () => {
          state.wishlistOnly = !state.wishlistOnly;
          state.search = "";
          state.category = "";
          render();
        });
        document.getElementById("cart-button").addEventListener("click", openCart);
        document.getElementById("profile-button").addEventListener("click", () => {
          state.profileOpen = !state.profileOpen;
          const menu = document.getElementById("profile-menu");
          menu.classList.toggle("hidden", !state.profileOpen);
          document.getElementById("profile-button").setAttribute("aria-expanded", String(state.profileOpen));
        });
        document.getElementById("orders-button").addEventListener("click", () => {
          state.profileOpen = false;
          openOrders();
        });
        document.getElementById("logout-button").addEventListener("click", () => {
          state.customer = null;
          save(STORAGE.customer, null);
          state.authMode = "login";
          render();
        });
        document.getElementById("promo-button").addEventListener("click", () => {
          state.search = "";
          state.category = "";
          state.wishlistOnly = false;
          state.sort = "price-low";
          render();
          document.getElementById("section-offers")?.scrollIntoView({ behavior: "smooth" });
        });
        app.querySelector(".brand").addEventListener("click", (event) => {
          event.preventDefault();
          state.search = "";
          state.category = "";
          state.wishlistOnly = false;
          state.sort = "featured";
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }

      function addToCart(id) {
        state.cart[id] = (state.cart[id] || 0) + 1;
        save(STORAGE.cart, state.cart);
        render();
        showToast("Added to your cart.");
      }

      function toggleWishlist(id) {
        state.wishlist = state.wishlist.includes(id)
          ? state.wishlist.filter((item) => item !== id)
          : [...state.wishlist, id];
        save(STORAGE.wishlist, state.wishlist);
        render();
        showToast(state.wishlist.includes(id) ? "Saved to your wishlist." : "Removed from your wishlist.");
      }

      function showOverlay(content, className = "") {
        const layer = document.createElement("div");
        layer.className = `overlay ${className}`;
        layer.innerHTML = content;
        layer.addEventListener("click", (event) => {
          if (event.target === layer) layer.remove();
        });
        document.body.appendChild(layer);
        return layer;
      }

      function openCart() {
        const items = Object.entries(state.cart).filter(([, quantity]) => quantity > 0);
        const subtotal = items.reduce((sum, [id, quantity]) => sum + ((productById(id)?.price || 0) * quantity), 0);
        const drawer = showOverlay(`
          <aside class="drawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
            <div class="drawer-head"><div><h2>Your cart <span style="color:#918c99;font-size:13px;font-weight:500">(${cartCount()} items)</span></h2><p>Your lovely finds, all together.</p></div><button class="close-button" data-close aria-label="Close cart">×</button></div>
            <div class="drawer-items">${items.length ? items.map(([id, quantity]) => {
              const product = productById(id);
              if (!product) return "";
              return `<div class="cart-item">
                <div class="cart-thumb" style="--art-bg:${product.tone}"><span class="photo-fallback" aria-hidden="true">${product.emoji}</span><img src="${productArt(product)}" alt="" onerror="this.style.display='none'"></div>
                <div><p class="cart-item-name">${escapeHtml(product.name)}</p><span class="cart-item-price">${money(product.price)} each</span><br><span class="quantity-control"><button type="button" data-quantity="${id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${quantity}</span><button type="button" data-quantity="${id}" data-delta="1" aria-label="Increase quantity">+</button></span><button type="button" class="remove-button" data-remove="${id}">Remove</button></div>
                <strong style="font-size:12px">${money(product.price * quantity)}</strong>
              </div>`;
            }).join("") : `<div class="drawer-empty"><div><span>🛍️</span><strong>Your cart is waiting for a little joy</strong><p>Add something lovely to get started.</p></div></div>`}</div>
            <div class="drawer-bottom"><p class="subtotal-line"><span>Subtotal</span><span>${money(subtotal)}</span></p><p class="shipping-note">Shipping and discounts calculated at checkout.</p><button class="primary-button" data-checkout ${items.length ? "" : "disabled"}>Continue to checkout</button></div>
          </aside>`);
        drawer.querySelector("[data-close]").addEventListener("click", () => drawer.remove());
        drawer.querySelectorAll("[data-quantity]").forEach((button) => button.addEventListener("click", () => {
          const id = button.dataset.quantity;
          state.cart[id] = Math.max(0, (state.cart[id] || 0) + Number(button.dataset.delta));
          if (!state.cart[id]) delete state.cart[id];
          save(STORAGE.cart, state.cart);
          drawer.remove();
          render();
          openCart();
        }));
        drawer.querySelectorAll("[data-remove]").forEach((button) => button.addEventListener("click", () => {
          delete state.cart[button.dataset.remove];
          save(STORAGE.cart, state.cart);
          drawer.remove();
          render();
          openCart();
          showToast("Item removed from your cart.");
        }));
        const checkoutButton = drawer.querySelector("[data-checkout]");
        if (checkoutButton) checkoutButton.addEventListener("click", () => {
          drawer.remove();
          openCheckout();
        });
      }

      function openProduct(id) {
        const product = productById(id);
        if (!product) return;
        const layer = document.createElement("div");
        layer.className = "modal-layer";
        layer.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(product.name)}">
          <div class="modal-head"><h2>Product details</h2><button class="close-button" data-close aria-label="Close details">×</button></div>
          <div class="modal-body"><div class="detail-product">
            <div class="detail-image" style="--art-bg:${product.tone}"><span class="photo-fallback" aria-hidden="true">${product.emoji}</span><img src="${productArt(product)}" alt="${escapeHtml(product.name)}" onerror="this.style.display='none'"></div>
            <div class="detail-copy"><p class="product-category">${escapeHtml(product.category)}</p><h3>${escapeHtml(product.name)}</h3><div class="rating">★ <span>${product.rating}</span><span>· 128 reviews</span></div><div class="price-row"><span class="price">${money(product.price)}</span><span class="old-price">${money(product.oldPrice)}</span></div><p>${escapeHtml(product.description)}</p><button class="add-button" data-add-detail="${product.id}">Add to Cart</button><button type="button" class="text-button" data-wish-detail="${product.id}">${state.wishlist.includes(product.id) ? "♥ Saved to wishlist" : "♡ Add to wishlist"}</button></div>
          </div></div>
        </section>`;
        layer.addEventListener("click", (event) => { if (event.target === layer) layer.remove(); });
        document.body.appendChild(layer);
        layer.querySelector("[data-close]").addEventListener("click", () => layer.remove());
        layer.querySelector("[data-add-detail]").addEventListener("click", () => { layer.remove(); addToCart(id); });
        layer.querySelector("[data-wish-detail]").addEventListener("click", () => { layer.remove(); toggleWishlist(id); });
      }

      function openCheckout() {
        const cartItems = Object.entries(state.cart).filter(([, quantity]) => quantity > 0);
        if (!cartItems.length) return;
        state.coupon = null;
        const subtotal = cartItems.reduce((sum, [id, quantity]) => sum + productById(id).price * quantity, 0);
        const layer = document.createElement("div");
        layer.className = "modal-layer";
        layer.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-label="Checkout">
          <div class="modal-head"><h2>Almost yours ✨</h2><button class="close-button" data-close aria-label="Close checkout">×</button></div>
          <div class="modal-body">
            <label class="product-category" for="coupon-code">Have a discount code?</label>
            <div class="coupon-row"><input id="coupon-code" placeholder="Enter coupon code" autocomplete="off"><button type="button" id="apply-coupon">Apply</button></div>
            <p class="coupon-message" id="coupon-message" aria-live="polite"></p>
            <div class="checkout-summary" id="checkout-summary"></div>
            <form id="checkout-form">
              <div class="checkout-fields">
                <div class="form-field"><label for="shipping-name">Name</label><input id="shipping-name" name="name" value="${escapeHtml(state.customer.name)}" required></div>
                <div class="form-field"><label for="shipping-address">Delivery address</label><input id="shipping-address" name="address" placeholder="Street, city, postal code" required></div>
              </div>
              <button class="primary-button" type="submit">Place my order</button>
            </form>
          </div>
        </section>`;
        document.body.appendChild(layer);
        const summary = layer.querySelector("#checkout-summary");
        const renderSummary = () => {
          const discount = state.coupon === "MANGO15" ? Math.round(subtotal * .15) : state.coupon === "SAVE10" ? Math.round(subtotal * .10) : 0;
          summary.innerHTML = `<p><span>Subtotal</span><span>${money(subtotal)}</span></p>${discount ? `<p><span>Discount (${state.coupon})</span><span>−${money(discount)}</span></p>` : ""}<p><span>Total</span><span>${money(subtotal - discount)}</span></p>`;
          return { discount, total: subtotal - discount };
        };
        renderSummary();
        layer.addEventListener("click", (event) => { if (event.target === layer) layer.remove(); });
        layer.querySelector("[data-close]").addEventListener("click", () => layer.remove());
        layer.querySelector("#apply-coupon").addEventListener("click", () => {
          const code = layer.querySelector("#coupon-code").value.trim().toUpperCase();
          const message = layer.querySelector("#coupon-message");
          if (code === "MANGO15" || code === "SAVE10") {
            state.coupon = code;
            message.textContent = `${code} applied — lovely savings added!`;
            message.style.color = "var(--green)";
            renderSummary();
          } else {
            state.coupon = null;
            message.textContent = code ? "That code doesn't look right. Try MANGO15 or SAVE10." : "Enter a coupon code to apply it.";
            message.style.color = "#b54c61";
            renderSummary();
          }
        });
        layer.querySelector("#checkout-form").addEventListener("submit", (event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const totals = renderSummary();
          const order = {
            id: "SS" + Date.now().toString().slice(-8),
            date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
            total: totals.total,
            itemCount: cartCount(),
            items: cartItems.map(([id, quantity]) => ({ id, quantity })),
            address: String(form.get("address")).trim()
          };
          state.orders.unshift(order);
          state.cart = {};
          save(STORAGE.orders, state.orders);
          save(STORAGE.cart, state.cart);
          layer.remove();
          render();
          showToast("Order placed — thank you for shopping with us!");
        });
      }

      function openOrders() {
        const content = state.orders.length ? `<div class="orders-list">${state.orders.map((order) => `<article class="order-row"><div class="order-row-head"><span>Order #${escapeHtml(order.id)}</span><span>${money(order.total)}</span></div><p>${escapeHtml(order.date)} · ${order.itemCount} item${order.itemCount === 1 ? "" : "s"} · ${escapeHtml(order.address)}</p></article>`).join("")}</div>` : `<div class="drawer-empty" style="min-height:180px"><div><span>📦</span><strong>No orders yet</strong><p>Your next favorite is just around the corner.</p></div></div>`;
        const layer = document.createElement("div");
        layer.className = "modal-layer";
        layer.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-label="My orders"><div class="modal-head"><h2>My Orders</h2><button class="close-button" data-close aria-label="Close orders">×</button></div><div class="modal-body">${content}</div></section>`;
        layer.addEventListener("click", (event) => { if (event.target === layer) layer.remove(); });
        document.body.appendChild(layer);
        layer.querySelector("[data-close]").addEventListener("click", () => layer.remove());
      }

      render();
    })();
