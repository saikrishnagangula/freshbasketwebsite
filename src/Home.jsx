

import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Navigation Section */}
      <nav className="home-navbar">

        <h1 className="brand-logo">🥬 Fresh Basket</h1>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/veg">Veg</a>
          <a href="/nonveg">Non-Veg</a>
          <a href="/about">About Us</a>
        </div>

        <div className="nav-search">
          <input
            type="text"
            placeholder="Search for products..."
          />
          <span>🔍</span>
        </div>

        <a href="/cart" className="cart-icon">
          🛒
        </a>

      </nav>

      {/* Hero Section */}
      <section className="home-hero">

        <div className="hero-content">

          <h1 className="hero-logo">🥬 Fresh Basket</h1>

          <h2>
            Shop <span>Fresh.</span> Live Healthy.
          </h2>

          <p>
            Get fresh groceries, fruits and more delivered
            to your doorstep!
          </p>

          <div className="home-search">

            <span className="location-icon">📍</span>

            <input
              type="text"
              placeholder="Hyderabad, Telangana"
            />

            <span className="search-divider"></span>

            <span className="search-icon">🔍</span>

            <input
              type="text"
              placeholder="Search for vegetables, fruits..."
            />

          </div>

          <div className="hero-buttons">
            <button className="explore-btn">
              Shop Now
            </button>

            <button className="about-btn">
              Discover More
            </button>
          </div>

        </div>
      </section>

      {/* Welcome Section */}
      <section className="welcome-section">

        <div className="welcome-content">

          <span className="section-tag">
            WELCOME TO FRESH BASKET
          </span>

          <h2>
            Fresh Products. Great Savings.
            <span> Delivered Fresh.</span>
          </h2>

          <p>
            Fresh Basket makes shopping simple and convenient.
            Explore a wide range of fresh vegetables, fruits,
            groceries, dairy products and non-veg items.
            Enjoy quality products at affordable prices
            from the comfort of your home.
          </p>

        </div>

        <div className="welcome-image">

          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e"
            alt="Fresh vegetables and groceries"
          />

          <div className="image-label">
            <span>💚</span>
            <div>
              <h4>Freshness Guaranteed</h4>
              <p>At Your Doorstep</p>
            </div>
          </div>

        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">

        <div className="section-heading">

          <span className="section-tag">OUR SERVICES</span>

          <h2>Everything You Need, In One Place</h2>

          <p>
            Discover a better way to enjoy fresh products.
          </p>

        </div>

        <div className="service-container">

          {/* Vegetables */}
          <div className="service-card">

            <div className="service-image">
              <img
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999"
                alt="Fresh vegetables"
              />
            </div>

            <div className="service-details">
              <span className="service-number">01</span>
              <h3>Fresh Vegetables</h3>
              <p>
                Farm-fresh vegetables at affordable prices.
              </p>
            </div>

          </div>

          {/* Fruits */}
          <div className="service-card">

            <div className="service-image">
              <img
                src="https://images.unsplash.com/photo-1619566636858-adf3ef46400b"
                alt="Fresh fruits"
              />
            </div>

            <div className="service-details">
              <span className="service-number">02</span>
              <h3>Fresh Fruits</h3>
              <p>
                Nature's goodness in every bite.
              </p>
            </div>

          </div>

          {/* Non Veg */}
          <div className="service-card">

            <div className="service-image">
              <img
                src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f"
                alt="Fresh meat"
              />
            </div>

            <div className="service-details">
              <span className="service-number">03</span>
              <h3>Non-Veg Delights</h3>
              <p>
                Fresh chicken, meat and more.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Popular Products Section */}
      <section className="products-section">

        <div className="section-heading">

          <span className="section-tag">
            POPULAR PRODUCTS
          </span>

          <h2>Shop Your Favourite Products</h2>

          <p>
            Fresh quality products for your everyday needs.
          </p>

        </div>

        <div className="products-container">

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1546094096-0df4bcaaa337"
              alt="Tomatoes"
            />
            <h3>Fresh Tomatoes</h3>
            <p>Fresh and juicy tomatoes</p>
            <h4>₹30 / kg</h4>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1568702846914-96b305d2aaeb"
              alt="Apples"
            />
            <h3>Fresh Apples</h3>
            <p>Sweet and healthy apples</p>
            <h4>₹120 / kg</h4>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1604503468506-a8da13d82791"
              alt="Chicken"
            />
            <h3>Fresh Chicken</h3>
            <p>Quality chicken products</p>
            <h4>₹220 / kg</h4>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1550583724-b2692b85b150"
              alt="Milk"
            />
            <h3>Fresh Milk</h3>
            <p>Daily dairy essentials</p>
            <h4>₹30 / packet</h4>
          </div>

        </div>

      </section>

      {/* Why Choose Us */}
      <section className="why-section">

        <div className="section-heading">

          <span className="section-tag">
            WHY CHOOSE US?
          </span>

          <h2>Why Shop with Fresh Basket?</h2>

          <p>
            Everything that makes your shopping experience special.
          </p>

        </div>

        <div className="why-container">

          <div className="why-card">
            <div className="why-icon">🥦</div>
            <h3>Fresh Products</h3>
            <p>Fresh vegetables, fruits and quality products.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">💰</div>
            <h3>Affordable Prices</h3>
            <p>Shop your daily essentials at great prices.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Get your favourite products delivered home.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">🎁</div>
            <h3>Exciting Offers</h3>
            <p>Enjoy special deals on selected products.</p>
          </div>

        </div>

      </section>

      {/* Call To Action */}
      <section className="home-cta">

        <div>

          <span>YOUR FRESH SHOPPING STARTS HERE</span>

          <h2>
            Good Food is Always a Good Idea!
          </h2>

          <p>
            Explore delicious products and make every
            meal special.
          </p>

          <button>
            Discover Fresh Products →
          </button>

        </div>

      </section>

      {/* Footer */}
      <footer className="home-footer">

        <div className="footer-main">

          <h2>🥬 Fresh Basket<span>.</span></h2>

          <p>
            Fresh groceries. Quality products.
            Happy customers.
          </p>

        </div>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/veg">Veg</a>
          <a href="/nonveg">Non-Veg</a>
          <a href="/about">About Us</a>
        </div>

        <div className="footer-bottom">

          <p>
            © 2026 Fresh Basket. All rights reserved.
          </p>

          <p>
            Made with ❤️ for healthy living
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;
