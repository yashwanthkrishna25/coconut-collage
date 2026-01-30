import { useEffect } from "react";
import Navbar from "../Navbar/Navbar";
import "./Landing.css";
import coconutVideo from "../Login/coconute.mp4"; 

function Landing() {
    useEffect(() => {
    const elements = document.querySelectorAll(".feature-row");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.3 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
  return (
    <div className="landing-container">
      <Navbar />
      <section className="welcome-video-section">
        <video
          className="bg-video"
          src={coconutVideo}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="overlay"></div>

        <div className="hero">
          <h1 className="heading">Fresh Coconut Products 🌴🥥</h1>
          <p className="tagline">Pure • Natural • Direct from Farms</p>
        </div>
      </section>
 
  <section className="features">
      <div className="feature-row">
        <div className="feature-text">
          <h2>🌱 100% Organic Coconuts</h2>
          <p>
            Naturally grown coconuts without chemicals, ensuring purity,
            freshness, and health benefits.
          </p>
        </div>
        <div className="feature-image">
          <img src="https://i.pinimg.com/1200x/a1/4d/5c/a14d5c7c94f86534c9fb6e083a289548.jpg" />
        </div>
      </div>

      <div className="feature-row reverse">
        <div className="feature-text">
          <h2>🏡 Farm to Home Delivery</h2>
          <p>
            Directly sourced from farmers and delivered fresh to your doorstep.
          </p>
        </div>
        <div className="feature-image">
          <img src="https://i.pinimg.com/1200x/02/69/1c/02691c933f3922d8f36657dfa339ffe0.jpg" />
        </div>
      </div>

      <div className="feature-row">
        <div className="feature-text">
          <h2>🧴 Cold-Pressed Coconut Oil</h2>
          <p>
            Traditional extraction that preserves nutrients and aroma.
          </p>
        </div>
        <div className="feature-image">
          <img src="https://i.pinimg.com/1200x/69/f5/c7/69f5c7781ab4e7b1bda4dfffb596dacd.jpg" />
        </div>
      </div>
    </section>
      <footer>
    <p className="f2">© 2026 Fresh Coconut. All rights reserved by Yashwanth.</p>
      </footer>
    </div>
  );
}

export default Landing;


