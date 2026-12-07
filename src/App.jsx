import { useState } from "react";

const products = [
  { id: 1, name: "AirBeat Headphones", category: "Electronics", price: 2499, oldPrice: 3299, icon: "bi-headphones", color: "purple", tag: "BESTSELLER" },
  { id: 2, name: "Urban Sneakers", category: "Fashion", price: 1899, oldPrice: 2599, icon: "bi-scooter", color: "pink", tag: "TRENDING" },
  { id: 3, name: "Smart Watch Pro", category: "Electronics", price: 3299, oldPrice: 4499, icon: "bi-smartwatch", color: "blue", tag: "NEW" },
  { id: 4, name: "Everyday Backpack", category: "Accessories", price: 1299, oldPrice: 1799, icon: "bi-backpack", color: "orange", tag: "POPULAR" },
  { id: 5, name: "Classic Sunglasses", category: "Accessories", price: 899, oldPrice: 1299, icon: "bi-sunglasses", color: "green", tag: "SALE" },
  { id: 6, name: "Mini Bluetooth Speaker", category: "Electronics", price: 1499, oldPrice: 1999, icon: "bi-speaker", color: "yellow", tag: "HOT PICK" },
  { id: 7, name: "Style Hoodie", category: "Fashion", price: 1599, oldPrice: 2199, icon: "bi-bag-heart", color: "blue", tag: "TRENDING" },
  { id: 8, name: "Travel Bottle", category: "Lifestyle", price: 599, oldPrice: 899, icon: "bi-cup-straw", color: "pink", tag: "ECO PICK" },
];

const categories = ["All", "Electronics", "Fashion", "Accessories", "Lifestyle"];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category === "All" || product.category === category
    )
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      return a.id - b.id;
    });

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function addToCart(product) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });

    setNotice(`${product.name} added to cart!`);
    setTimeout(() => setNotice(""), 2200);
  }

  function changeQuantity(id, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function toggleWishlist(id) {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((itemId) => itemId !== id)
        : [...current, id]
    );
  }

  function scrollToProducts() {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <div>
      {/* Announcement bar */}
      <div className="announcement">
        <i className="bi bi-stars"></i>
        EXTRA 10% OFF YOUR FIRST ORDER — USE CODE VIBE10
        <i className="bi bi-stars"></i>
      </div>

      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top">
        <div className="container py-2">
          <a className="navbar-brand logo" href="#home">
            <span className="logo-icon">
              <i className="bi bi-bag-heart-fill"></i>
            </span>
            Vibe<span>Cart.</span>
          </a>

          <div className="nav-actions ms-auto">
            <button
              className="icon-button"
              onClick={scrollToProducts}
              aria-label="Search products"
            >
              <i className="bi bi-search"></i>
            </button>

            <button
              className="icon-button wishlist-nav"
              onClick={() => {
                setCategory("All");
                setSearch("");
                scrollToProducts();
              }}
              aria-label="View products"
            >
              <i className="bi bi-heart"></i>
              <span>{wishlist.length}</span>
            </button>

            <button
              className="cart-button"
              onClick={() => setCartOpen(true)}
            >
              <i className="bi bi-bag"></i>
              <span className="cart-label">Cart</span>
              <span className="cart-count">{cartCount}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero section */}
      <section className="hero" id="home">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6 hero-content">
              <div className="hero-label">
                <i className="bi bi-lightning-charge-fill"></i>
                YOUR NEW FAVOURITE STORE
              </div>

              <h1>
                Find your
                <br />
                <span>vibe.</span> Love your
                <br />
                cart.
              </h1>

              <p>
                Discover cool finds, everyday essentials, and little things
                that make life more exciting. Your next favourite thing is
                just a click away.
              </p>

              <div className="hero-buttons">
                <button className="primary-button" onClick={scrollToProducts}>
                  Explore Collection <i className="bi bi-arrow-up-right"></i>
                </button>

                <a href="#benefits" className="secondary-link">
                  Why VibeCart? <i className="bi bi-arrow-down-right"></i>
                </a>
              </div>

              <div className="hero-stats">
                <div>
                  <strong>8+</strong>
                  <span>Cool products</span>
                </div>
                <div>
                  <strong>4</strong>
                  <span>Fun categories</span>
                </div>
                <div>
                  <strong>100%</strong>
                  <span>Good vibes</span>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="hero-art">
                <div className="floating-bubble bubble-one">
                  <i className="bi bi-stars"></i> Made for you
                </div>

                <div className="hero-circle">
                  <div className="hero-product">
                    <i className="bi bi-headphones"></i>
                  </div>
                  <div className="hero-mini-card">
                    <span>YOUR NEXT FAVOURITE</span>
                    <strong>Big style. Good vibes.</strong>
                  </div>
                </div>

                <div className="floating-bubble bubble-two">
                  <i className="bi bi-heart-fill"></i> Love every pick
                </div>

                <span className="decor decor-one">✦</span>
                <span className="decor decor-two">✳</span>
                <span className="decor decor-three">+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand strip */}
      <section className="brand-strip">
        <div className="container">
          <p>YOUR EVERYDAY DISCOVERY DESTINATION</p>
          <div className="brand-list">
            <span><i className="bi bi-lightning-charge"></i> TECH</span>
            <span><i className="bi bi-stars"></i> STYLE</span>
            <span><i className="bi bi-heart"></i> LIFESTYLE</span>
            <span><i className="bi bi-bag"></i> ACCESSORIES</span>
          </div>
        </div>
      </section>

      {/* Products section */}
      <section className="products-section" id="products">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE GOOD STUFF</span>
              <h2>Trending <span>right now.</span></h2>
              <p>Handpicked finds that deserve a place in your cart.</p>
            </div>

            <div className="search-box">
              <i className="bi bi-search"></i>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search products"
              />
              {search && (
                <button onClick={() => setSearch("")} aria-label="Clear search">
                  <i className="bi bi-x"></i>
                </button>
              )}
            </div>
          </div>

          <div className="filter-row">
            <div className="category-filters">
              {categories.map((item) => (
                <button
                  key={item}
                  className={`filter-button ${category === item ? "active" : ""}`}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <select
              className="sort-select"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <div className="row g-4">
            {filteredProducts.map((product) => (
              <div className="col-6 col-lg-3" key={product.id}>
                <article className="product-card">
                  <div className={`product-art ${product.color}`}>
                    <span className="product-tag">{product.tag}</span>

                    <button
                      className={`heart-button ${
                        wishlist.includes(product.id) ? "hearted" : ""
                      }`}
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Toggle wishlist"
                    >
                      <i
                        className={`bi ${
                          wishlist.includes(product.id)
                            ? "bi-heart-fill"
                            : "bi-heart"
                        }`}
                      ></i>
                    </button>

                    <i className={`bi ${product.icon} product-icon`}></i>
                    <span className="art-sparkle sparkle-one">✦</span>
                    <span className="art-sparkle sparkle-two">✳</span>
                  </div>

                  <div className="product-info">
                    <span className="product-category">{product.category}</span>
                    <h3>{product.name}</h3>

                    <div className="price-row">
                      <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                      <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
                    </div>

                    <button
                      className="add-button"
                      onClick={() => addToCart(product)}
                    >
                      <i className="bi bi-bag-plus"></i> Add to Cart
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-results">
              <i className="bi bi-search"></i>
              <h3>No products found</h3>
              <p>Try a different search or category.</p>
              <button
                className="primary-button"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Show all products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Promotional banner */}
      <section className="promo-section">
        <div className="container">
          <div className="promo-banner">
            <div>
              <span className="eyebrow">A LITTLE TREAT FOR YOU</span>
              <h2>Good finds. <br />Even better prices.</h2>
              <p>Discover your next favourite without breaking the bank.</p>
              <button className="promo-button" onClick={scrollToProducts}>
                Shop the collection <i className="bi bi-arrow-right"></i>
              </button>
            </div>

            <div className="promo-art">
              <i className="bi bi-gift-fill"></i>
              <span className="promo-star star-a">✦</span>
              <span className="promo-star star-b">✳</span>
              <span className="promo-circle"></span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits-section" id="benefits">
        <div className="container">
          <div className="text-center benefits-heading">
            <span className="eyebrow">THE VIBECART DIFFERENCE</span>
            <h2>Shopping should feel <span>good.</span></h2>
          </div>

          <div className="row g-4">
            <div className="col-6 col-lg-3">
              <div className="benefit-card">
                <div className="benefit-icon purple-bg">
                  <i className="bi bi-truck"></i>
                </div>
                <h3>Easy shopping</h3>
                <p>Browse your favourites in one place.</p>
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <div className="benefit-card">
                <div className="benefit-icon pink-bg">
                  <i className="bi bi-heart"></i>
                </div>
                <h3>Wishlist love</h3>
                <p>Keep the products you love close.</p>
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <div className="benefit-card">
                <div className="benefit-icon yellow-bg">
                  <i className="bi bi-stars"></i>
                </div>
                <h3>Fresh finds</h3>
                <p>Discover something new every time.</p>
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <div className="benefit-card">
                <div className="benefit-icon green-bg">
                  <i className="bi bi-phone"></i>
                </div>
                <h3>Mobile friendly</h3>
                <p>Shop comfortably on any screen.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-box">
            <div>
              <span className="eyebrow">GOOD THINGS IN YOUR INBOX</span>
              <h2>Stay in the <span>loop.</span></h2>
              <p>Get the latest finds and special offers.</p>
            </div>

            <form
              className="newsletter-form"
              onSubmit={(event) => {
                event.preventDefault();
                setNotice("Thanks for joining the VibeCart demo!");
                event.target.reset();
                setTimeout(() => setNotice(""), 2500);
              }}
            >
              <input
                type="email"
                placeholder="Enter your email address"
                required
                aria-label="Email address"
              />
              <button type="submit">
                Join us <i className="bi bi-arrow-right"></i>
              </button>
            </form>
            <small>Demo form only — no email is stored or sent.</small>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <a className="navbar-brand logo" href="#home">
              <span className="logo-icon">
                <i className="bi bi-bag-heart-fill"></i>
              </span>
              Vibe<span>Cart.</span>
            </a>

            <p>Find your vibe. Love your cart. ✨</p>

            <div className="social-icons">
              <a href="#home" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
              <a href="#home" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
              <a href="#home" aria-label="Pinterest"><i className="bi bi-pinterest"></i></a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 VibeCart. Made for good vibes.</span>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>

      {/* Notification */}
      {notice && (
        <div className="toast-message">
          <i className="bi bi-check-circle-fill"></i> {notice}
        </div>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(event) => event.stopPropagation()}>
            <div className="cart-header">
              <div>
                <span className="eyebrow">YOUR PICKS</span>
                <h2>Your cart ({cartCount})</h2>
              </div>
              <button
                className="close-button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <i className="bi bi-bag"></i>
                <h3>Your cart is waiting!</h3>
                <p>Add something you love to get started.</p>
                <button
                  className="primary-button"
                  onClick={() => {
                    setCartOpen(false);
                    scrollToProducts();
                  }}
                >
                  Explore products
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className={`cart-item-icon ${item.color}`}>
                        <i className={`bi ${item.icon}`}></i>
                      </div>

                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <strong>₹{item.price.toLocaleString("en-IN")}</strong>

                        <div className="quantity-control">
                          <button onClick={() => changeQuantity(item.id, -1)} aria-label="Decrease quantity">−</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => changeQuantity(item.id, 1)} aria-label="Increase quantity">+</button>
                        </div>
                      </div>

                      <button
                        className="remove-button"
                        onClick={() =>
                          setCart((current) =>
                            current.filter((product) => product.id !== item.id)
                          )
                        }
                        aria-label="Remove item"
                      >
                        <i className="bi bi-trash3"></i>
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="subtotal-row">
                    <span>Subtotal</span>
                    <strong>₹{total.toLocaleString("en-IN")}</strong>
                  </div>
                  <p>Shipping and taxes are not included.</p>
                  <button
                    className="checkout-button"
                    onClick={() => {
                      setNotice("Checkout is a demo. No payment was taken.");
                      setCartOpen(false);
                      setTimeout(() => setNotice(""), 3000);
                    }}
                  >
                    Continue to checkout <i className="bi bi-arrow-right"></i>
                  </button>
                  <small>Demo checkout — no real payment is processed.</small>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;