import "./Home.css";
function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1>Fresh & Natural Coconut Products 🥥</h1>
        <p>
          We bring you farm-fresh coconuts and coconut-based products directly
          from trusted farmers to your doorstep.
        </p>
      </div>
      <div className="image-section">
        <img src="/images/coconut-water.jpg" alt="Fresh coconut water" />
        <img src="/images/coconut-oil.jpg" alt="Cold pressed coconut oil" />
        <img src="/images/coconut-sweets.jpg" alt="Coconut sweets" />
      </div>

      <div className="about">
        <p>
          Our products include tender coconut water, pure coconut oil, coconut
          milk, and traditional coconut sweets. Every product is hygienically
          processed to maintain natural taste and nutrition.
        </p>
      </div>

      <div className="how-it-works">
        <h2>How It Works 🌴</h2>

        <div className="steps">
          <div className="step">
            <h3>🥥 Fresh Harvest</h3>
            <p>Coconuts are sourced directly from local farmers.</p>
          </div>

          <div className="step">
            <h3>🧼 Hygienic Processing</h3>
            <p>Processed using clean, food-grade standards.</p>
          </div>

          <div className="step">
            <h3>🚚 Fast Delivery</h3>
            <p>Delivered fresh and safely to your home.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
