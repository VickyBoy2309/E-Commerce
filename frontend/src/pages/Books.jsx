import { Link } from "react-router-dom"
// Slideshow Banner Imports
import PromoSlider from "../components/layout/PromoSlider.jsx";
import { promoBanners } from "../data/promoBanner.js";

// Category Navigation Imports
import CategoryNav from "../components/layout/CategoryNav.jsx";
import categoryNav from "../data/categoryNav.js";

// Top Deals Imports
import TopDeals from "../components/layout/TopDeals.jsx";
import topDeals from "../data/topDeals.js";

// Fiction Background
import fictionBackground from "../assets/images/12-Books/fiction/Fiction background.png";

// Non Fiction Background
import nonfictionBackground from "../assets/images/12-Books/nonfiction/Non-fiction background.png";

// Styles
import "../styles/Books.css";

// Shop By Language
import shopByLanguage from "../data/shopByLanguage.js";

export default function Books() {
  return (
    <main className="books-page">
      {/* Slideshow Banners */}
      <PromoSlider banners={promoBanners.books} />

      {/* Category Navigation */}
      <CategoryNav categories={categoryNav.books} />

      {/* Fiction Section */}
      <TopDeals
        title="Fiction"
        products={topDeals.fiction}
        backgroundImage={fictionBackground}
      />

      {/* Non Fiction Section */}
      <TopDeals
        title="Non Fiction"
        products={topDeals.nonFiction}
        backgroundImage={nonfictionBackground}
      />

      {/* Banner */}
      <img
        src={topDeals.booksBanners[0].image}
        alt={topDeals.booksBanners[0].alt}
        className="beauty-banner"
      />

      {/* Kids Faves */}
      <TopDeals title="Kids Faves" products={topDeals.kidsFaves} />

      {/* Hot Off The Press */}
      <TopDeals title="Hot Off The Press" products={topDeals.hotOffThePress} />

      {/* Shop By Language */}
      <section className="shop-by-language">
        <h2>Shop By Language</h2>

        <div className="shop-by-language-grid">
          {shopByLanguage.map((item) => (
            <Link
              to={item.link}
              key={item.id}
              className="shop-by-language-card"
            >
              <img src={item.image} alt={item.alt} />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
