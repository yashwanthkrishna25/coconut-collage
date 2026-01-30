import "./About.css";
import Image from "./image.png";

function About() {
  return (
    <div className="content">
      <h2>About Us</h2>

      <img src={Image} alt="Coconut Products" width="60%" height="60%"/>

      <p>
        We are passionate about delivering fresh and natural coconut products
        directly from trusted farms across India. Our mission is to bring you
        pure quality, unbeatable freshness, and the natural health benefits of
        coconuts in every product we offer.
      </p>

      <p>
        From tender coconut water and coconut milk to cold-pressed coconut oil
        and traditional coconut sweets, each product is carefully processed
        using hygienic methods while preserving its natural nutrients and taste.
      </p>

      <h3>🌴 Our Values</h3>
      <p>
        • 100% natural and chemical-free products <br />
        • Sourced directly from farmers <br />
        • Hygienic processing and eco-friendly packaging <br />
        • Fair pricing and honest quality
      </p>

      <h3>🚜 Our Farmers</h3>
      <p>
        We work closely with local farmers, supporting sustainable farming
        practices and ensuring fair compensation. This partnership helps us
        maintain consistent quality while contributing to rural communities.
      </p>

      <h3>🎯 Our Mission</h3>
      <p>
        Our mission is to promote a healthier lifestyle by making pure coconut
        products easily accessible while protecting nature and empowering
        farmers.
      </p>

      <h3>🤝 Why Choose Us?</h3>
      <p>
        Thousands of customers trust us for our freshness, transparency, and
        commitment to quality. When you choose us, you choose nature, health,
        and authenticity.
      </p>
    </div>
  );
}

export default About;
