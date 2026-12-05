import { Link } from "react-router-dom";

// Slideshow Banner Imports
import PromoSlider from "../components/layout/PromoSlider.jsx";
import { promoBanners } from "../data/promoBanner.js";

import "../styles/Accessories.css";

// Category Navigation Imports
import CategoryNav from "../components/layout/CategoryNav.jsx";
import categoryNav from "../data/categoryNav.js";

import TopDeals from "../components/layout/TopDeals.jsx";
import topDeals from "../data/topDeals.js";

// Jewellery & Ornaments Background
import jewelleryBackground from "../assets/images/03-Accessories/jewelleryOrnaments/Background Banner.png";

// Shop By Budget
import priceDrop99 from "../assets/images/03-Accessories/shopByBudget/01-99.webp";
import priceDrop199 from "../assets/images/03-Accessories/shopByBudget/02-199.webp";
import priceDrop999 from "../assets/images/03-Accessories/shopByBudget/03-999.webp";

export default function Accessories() {
  return (
    <main className="accessories-page">
      {/* Slideshow Banners */}
      <PromoSlider banners={promoBanners.accessories} />
      {/* Category Navigation */}
      <CategoryNav categories={categoryNav.accessories} />

      <TopDeals
        title="Men's Accessories"
        products={topDeals.mensAccessories}
        className="mens-accessories"
      />

      <TopDeals
        title="Women's Accessories"
        products={topDeals.womensAccessories}
        className="womens-accessories"
      />

      <TopDeals
        title="Jewellery & Ornaments"
        products={topDeals.jewelleryAndOrnaments}
        backgroundImage={jewelleryBackground}
        className="jewellery-ornaments-section"
      />

      {/* Price Surprise Store */}
      <div className="price-drop">
        <h2>Price Surprise Store</h2>

        <div className="price-drop-images">
          <Link
            to="/accessories/products?maxPrice=199"
            className="price-drop-card"
          >
            <img src={priceDrop99} alt="Shop accessories under ₹99" />
          </Link>

          <Link
            to="/accessories/products?maxPrice=299"
            className="price-drop-card"
          >
            <img src={priceDrop199} alt="Shop accessories under ₹199" />
          </Link>

          <Link
            to="/accessories/products?maxPrice=399"
            className="price-drop-card"
          >
            <img src={priceDrop999} alt="Shop accessories under ₹999" />
          </Link>
        </div>
      </div>

      <TopDeals
        title="Travel Accessories"
        products={topDeals.travelAccessories}
        className="travel-accessories"
      />

      <TopDeals
        title="Cool Accessories"
        products={topDeals.coolAccessories}
        className="cool-accessories"
      />

      <TopDeals
        title="Fashion Essentials"
        products={topDeals.fashionEssentials}
        className="fashion-essentials"
      />

      <TopDeals
        title="Grooming Accessories"
        products={topDeals.groomingAccessories}
        className="grooming-accessories"
      />

      <TopDeals
        title="Office Work Accessories"
        products={topDeals.officeWorkAccessories}
        className="office-accessories"
      />
    </main>
  );
}
