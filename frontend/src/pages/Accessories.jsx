// Slideshow Banner Imports
import PromoSlider from "../components/layout/PromoSlider.jsx";
import { promoBanners } from "../data/promoBanner.js";

import "../styles/Accessories.css";

// Category Navigation Imports
import CategoryNav from "../components/layout/CategoryNav.jsx";
import categoryNav from "../data/categoryNav.js";

import TopDeals from "../components/layout/TopDeals.jsx";
import topDeals from "../data/topDeals.js";

export default function Accessories() {
  return (
    <main className="accessories-page">
      {/* Slideshow Banners */}
      <PromoSlider banners={promoBanners.accessories} />
      {/* Category Navigation */}
      <CategoryNav categories={categoryNav.accessories} />

      <TopDeals title="Men's Accessories" products={topDeals.mensAccessories} />

      <TopDeals title="Women's Accessories" products={topDeals.womensAccessories}  />
    </main>
  );
}
