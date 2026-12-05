import { Link } from "react-router-dom";

// Slideshow Banner Imports
import PromoSlider from "../components/layout/PromoSlider.jsx";
import { promoBanners } from "../data/promoBanner.js";

import "../styles/ToysBaby.css";

// Category Navigation Imports
import CategoryNav from "../components/layout/CategoryNav.jsx";
import categoryNav from "../data/categoryNav.js";

import ToyBabyBanner from "../assets/images/09-Toys Baby/banner/Gifts for your loved ones.png";

import TopDeals from "../components/layout/TopDeals";
import topDeals from "../data/topDeals";

import dazzlingBackgroundBanner from "../assets/images/09-Toys Baby/dazzlingMegaDeals/Background Banner.png";

import preBestSell from "../data/preBestSell.js";

import priceDropBackgroundBanner from "../assets/images/09-Toys Baby/dazzlingMegaDeals/Background Banner.png";

import MobilesDeals from "../components/layout/MobilesDeals.jsx";
import mobilesDeals from "../data/mobilesDeals.js";

import budgetComboTopBanner from "../assets/images/09-Toys Baby/bestBudgetCombos/Top Banner.png";
import giftsSavings from "../data/giftsSavings.js";
import budgetComboBottomBanner from "../assets/images/09-Toys Baby/bestBudgetCombos/Bottom Banner.webp";

import FeaturedBrands from "../components/layout/FeaturedBrands.jsx";
import featuredBrands from "../data/featuredBrands.js";

import budgetWonders from "../data/shopByBudget.js";

import playhouseSaleBackgroundBanner from "../assets/images/09-Toys Baby/festivePlayhouseSale/Background Banner.png";

export default function ToysBaby() {
  return (
    <main className="toys-baby-page">
      {/* Slideshow Banners */}
      <PromoSlider banners={promoBanners.toysBaby} />
      {/* Category Navigation */}
      <CategoryNav categories={categoryNav.toysBaby} />

      <img
        src={ToyBabyBanner}
        alt="Toy & Baby Top Banner"
        className="top-main-banner"
      />

      {/* Tech Top Deals Section */}
      <TopDeals
        title="Dazzling Mega Deal"
        products={topDeals.dazzlingMegaDeals}
        backgroundImage={dazzlingBackgroundBanner}
        className="top-deals-tech"
      />

      {/* Premium Bestsellers */}
      <section className="premium-bestsellers-section">
        <h2 className="premium-bestsellers-title">Shop By Age</h2>

        <div className="premium-bestsellers-grid">
          {preBestSell.shopByAge.map((item) => (
            <Link
              to={item.link}
              key={item.id}
              className="premium-bestsellers-card"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="premium-bestsellers-image"
                loading="lazy"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Tech Top Deals Section */}
      <TopDeals
        title="Mega Price Drop"
        products={topDeals.megaPriceDropOnBrands}
        backgroundImage={priceDropBackgroundBanner}
        className="top-deals-tech"
      />

      <MobilesDeals
        title="Gifts For Your Siblings"
        products={mobilesDeals.giftsForYourSibling}
        className="gift-for-your-siblings"
      />
      <MobilesDeals
        title="Save On Pop Culture Picks"
        products={mobilesDeals.saveOnPopCulturePicks}
        className="save-on-pop-culture"
      />

      <section className="beauty-budget-combos">
        {/* Top Banner */}
        <img
          src={budgetComboTopBanner}
          alt="Great gifts, great savings"
          className="beauty-budget-top-banner"
        />

        {/* Six Promotional Images */}
        <div className="beauty-budget-combos-grid toy-baby-budget-combos-grid">
          {giftsSavings.bestBudgetCombos.map((product) => (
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
          src={budgetComboBottomBanner}
          alt=""
          aria-hidden="true"
          className="beauty-budget-bottom-banner"
        />
      </section>

      {/* Featured Brands */}
      <FeaturedBrands
        brands={featuredBrands.toysBabys}
        className="toysbaby-featured-brands"
      />

      <MobilesDeals
        title="Special For The Celebration"
        products={mobilesDeals.specialForTheCelebration}
        className="special-for-the-celebration"
      />

      <section className="best-budget-wonders-section">
        <h2 className="best-budget-wonders-title">Budget Buys</h2>

        <div className="best-budget-wonders-grid">
          {budgetWonders.budgetBuys.map((item) => (
            <Link
              to={item.link}
              className="best-budget-wonders-card"
              key={item.id}
            >
              <img src={item.image} alt={item.alt} loading="lazy" />
            </Link>
          ))}
        </div>
      </section>

      <TopDeals
        title="Festive Playhouse Sale"
        products={topDeals.festivePlayhouseSale}
        backgroundImage={playhouseSaleBackgroundBanner}
        className="top-deals-tech"
      />

      <MobilesDeals
        title="Winter Winners"
        products={mobilesDeals.winterWinners}
        className="save-on-pop-culture-picks"
      />
    </main>
  );
}
