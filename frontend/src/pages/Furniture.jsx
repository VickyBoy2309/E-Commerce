import { Link } from "react-router-dom";
// Slideshow Banner Imports
import PromoSlider from "../components/layout/PromoSlider.jsx";
import { promoBanners } from "../data/promoBanner.js";

// Category Navigation Imports
import CategoryNav from "../components/layout/CategoryNav.jsx";
import categoryNav from "../data/categoryNav.js";

import "../styles/Furniture.css";

import dealsOnBulk from "../assets/images/11-Furniture/banner/Deals on bulk orders.png";

import TopDeals from "../components/layout/TopDeals";
import topDeals from "../data/topDeals";

import bestSellingMattressesBackgroundBanner from "../assets/images/11-Furniture/bestSellingMattresses/Background Banner.png";
import trendingDealsOnBedsBackgroundBanner from "../assets/images/11-Furniture/trendingDealsOnBeds/Background Banner.png";
import bestDealsOnSofasBackgroundBanner from "../assets/images/11-Furniture/bestDealsOnSofas/Background Banner.png";
import offersOnOfficeChairsBackgroundBanner from "../assets/images/11-Furniture/offersOnOfficeChairs/Background Banner.png";

import top20CrazyDealsTop from "../assets/images/11-Furniture/top20CrazyDeals/Top Banner.png";
import giftsSavings from "../data/giftsSavings.js";
import top20CrazyDealsBottom from "../assets/images/11-Furniture/top20CrazyDeals/Bottom Banner.webp";

export default function Furniture() {
  return (
    <main className="furniture-page">
      {/* Slideshow Banners */}
      <PromoSlider banners={promoBanners.furniture} />
      {/* Category Navigation */}
      <CategoryNav categories={categoryNav.furniture} />

      <div className="main-deals-on-bulk-orders">
        <img
          src={dealsOnBulk}
          alt="Deals On Bulk Orders"
          className="deals-on-bulk-orders"
        />
      </div>

      {/* Best Selling Mattresses */}
      <TopDeals
        title="Best Selling Mattresses"
        products={topDeals.bestSellingMattresses}
        backgroundImage={bestSellingMattressesBackgroundBanner}
        className="top-deals-tech"
      />
      <TopDeals
        title="Trending Deals on Beds"
        products={topDeals.trendingDealsOnBeds}
        backgroundImage={trendingDealsOnBedsBackgroundBanner}
        className="top-deals-tech"
      />
      <TopDeals
        title="Best Deals on Sofas"
        products={topDeals.bestDealsOnSofas}
        backgroundImage={bestDealsOnSofasBackgroundBanner}
        className="top-deals-tech"
      />
      <TopDeals
        title="Offers on Office Chairs"
        products={topDeals.offersOnOfficeChairs}
        backgroundImage={offersOnOfficeChairsBackgroundBanner}
        className="top-deals-tech"
      />

      <section className="beauty-budget-combos">
        {/* Top Banner */}
        <img
          src={top20CrazyDealsTop}
          alt="Great gifts, great savings"
          className="beauty-budget-top-banner"
        />

        {/* Six Promotional Images */}
        <div className="beauty-budget-combos-grid furniture-top-crazy-deals">
          {giftsSavings.top20CrazyDealsLive.map((product) => (
            <Link
              to={product.link}
              key={product.id}
              className="beauty-budget-combo-link"
            >
              <img
                src={product.image}
                alt={product.alt}
                className="beauty-budget-combo-image"
                loading="lazy"
              />
            </Link>
          ))}
        </div>

        {/* Bottom Banner */}
        <img
          src={top20CrazyDealsBottom}
          alt=""
          aria-hidden="true"
          className="beauty-budget-bottom-banner"
        />
      </section>
    </main>
  );
}
