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
import lowPriceBackgroundBanner from "../assets/images/11-Furniture/lowPricesEveryday/Background Banner.png";
import hurryShopNowBackgroundBanner from "../assets/images/11-Furniture/hurryAndShopNow/Background Banner.png";
import dealsRefreshBackgroundBanner from "../assets/images/11-Furniture/dealsRefresh/Background Banner.png";
import top10BestSellersBackgroundBanner from "../assets/images/11-Furniture/top10BestSellers/Background Banner.png";

import top20CrazyDealsTop from "../assets/images/11-Furniture/top20CrazyDeals/Top Banner.png";
import giftsSavings from "../data/giftsSavings.js";
import top20CrazyDealsBottom from "../assets/images/11-Furniture/top20CrazyDeals/Bottom Banner.webp";

// Budget Wonders Image Imports
import budgetWonder5000 from "../assets/images/11-Furniture/budgetWonders/01-5000.webp";
import budgetWonder15000 from "../assets/images/11-Furniture/budgetWonders/02-15000.webp";
import budgetWonder30000 from "../assets/images/11-Furniture/budgetWonders/03-30000.webp";

import MobilesDeals from "../components/layout/MobilesDeals.jsx";
import mobilesDeals from "../data/mobilesDeals.js";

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

      <TopDeals
        title="Low Price Everyday"
        products={topDeals.lowPriceEveryday}
        backgroundImage={lowPriceBackgroundBanner}
        className="top-deals-tech"
      />
      <TopDeals
        title="Hurry And Shop Now!"
        products={topDeals.hurryAndShopNow}
        backgroundImage={hurryShopNowBackgroundBanner}
        className="top-deals-tech"
      />
      <TopDeals
        title="Hurry And Shop Now!"
        products={topDeals.dealsRefresh}
        backgroundImage={dealsRefreshBackgroundBanner}
        className="top-deals-tech"
      />

      {/* Budget Wonders Section */}
      <section className="furniture-budget-wonders-section">
        <h2 className="furniture-budget-wonders-title">Best Budget Wonders</h2>

        <div className="furniture-budget-wonders">
          <img src={budgetWonder5000} alt="Budget Wonders 5000" />
          <img src={budgetWonder15000} alt="Budget Wonders 15000" />
          <img src={budgetWonder30000} alt="Budget Wonders 30000" />
        </div>
      </section>

      {/* Slideshow Banners */}
      <PromoSlider
        banners={promoBanners.furnitureSlideshow}
        className="for-you-promo-slider"
      />

      <MobilesDeals
        title="Choice For Everyday Space"
        products={mobilesDeals.choicesForEverySpace}
        className="budget-deals"
      />

      <TopDeals
        title="Top 10 Best Sellers"
        products={topDeals.top10BestSellers}
        backgroundImage={top10BestSellersBackgroundBanner}
        className="top-deals-tech"
      />

      <MobilesDeals
        title="Celebrity Loved Brands"
        products={mobilesDeals.celebrityLovedBrands}
        className="budget-deals"
      />
      <MobilesDeals
        title="Deals On NammaCart Originals"
        products={mobilesDeals.dealsOnNammacartOriginals}
        className="budget-deals"
      />
      <MobilesDeals
        title="Savings On Everyday Needs"
        products={mobilesDeals.savingsOnEverydayNeeds}
        className="budget-deals"
      />
      <MobilesDeals
        title="Deals On Living Room"
        products={mobilesDeals.dealsOnLivingRoom}
        className="budget-deals"
      />
    </main>
  );
}
