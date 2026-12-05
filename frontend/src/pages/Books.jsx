import { Link } from "react-router-dom";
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

// India's Exam Library
import indiasExamLibrary from "../assets/images/12-Books/india'sExamLibrary/india'sExamBackground.png";

// Styles
import "../styles/Books.css";

// Shop By Language
import shopByLanguage from "../data/shopByLanguage.js";

// Shop By Budget
import priceDrop199 from "../assets/images/12-Books/budgetBuys/01-199.webp";
import priceDrop299 from "../assets/images/12-Books/budgetBuys/02-299.webp";
import priceDrop499 from "../assets/images/12-Books/budgetBuys/03-499.webp";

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
      <TopDeals
        title="Kids Faves"
        products={topDeals.kidsFaves}
        className="kids-faves-section"
      />

      {/* Hot Off The Press */}
      <TopDeals
        title="Hot Off The Press"
        products={topDeals.hotOffThePress}
        className="hot-off-the-press"
      />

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

      {/* Budget Buys */}
      <div className="price-drop">
        <h2>Budget Buys</h2>

        <div className="price-drop-images">
          <Link
            to="/accessories/products?maxPrice=199"
            className="price-drop-card"
          >
            <img src={priceDrop199} alt="Shop accessories under ₹99" />
          </Link>

          <Link
            to="/accessories/products?maxPrice=299"
            className="price-drop-card"
          >
            <img src={priceDrop299} alt="Shop accessories under ₹199" />
          </Link>

          <Link
            to="/accessories/products?maxPrice=399"
            className="price-drop-card"
          >
            <img src={priceDrop499} alt="Shop accessories under ₹999" />
          </Link>
        </div>
      </div>

      {/* India's Exam Library */}
      <TopDeals
        title="India's Exam Library"
        products={topDeals.indiasExamLibrary}
        backgroundImage={indiasExamLibrary}
      />

      {/* For All Degrees */}
      <TopDeals title="For All Degrees" products={topDeals.forAllDegrees} className="for-all-degrees"/>
    </main>
  );
}
