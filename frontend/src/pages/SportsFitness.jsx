import { Link } from "react-router-dom";

// Slideshow Banner Imports
import PromoSlider from "../components/layout/PromoSlider.jsx";
import { promoBanners } from "../data/promoBanner.js";

import "../styles/SportsFitness.css";

// Category Navigation Imports
import CategoryNav from "../components/layout/CategoryNav.jsx";
import categoryNav from "../data/categoryNav.js";

import TopDeals from "../components/layout/TopDeals";
import topDeals from "../data/topDeals";

import MobilesDeals from "../components/layout/MobilesDeals.jsx";
import mobilesDeals from "../data/mobilesDeals.js";

import dazzlingBackgroundBanner from "../assets/images/10-Sports and Fitness/dazzlingMegaDeals/Background Banner.png";

import meetYourVibeBackgroundBanner from "../assets/images/10-Sports and Fitness/meetYourVibe/Background Banner.png";

import budgetWonders from "../data/shopByBudget.js";

import bestBudgetTopBanner from "../assets/images/10-Sports and Fitness/bestBudgetCombos/Top Banner.png";
import giftsSavings from "../data/giftsSavings.js";
import bestBudgetBottomBanner from "../assets/images/10-Sports and Fitness/bestBudgetCombos/Bottom Banner.webp";

export default function SportsFitness() {
  return (
    <main className="sport-fitness-page">
      {/* Slideshow Banners */}
      <PromoSlider banners={promoBanners.sportsFitness} />
      {/* Category Navigation */}
      <CategoryNav categories={categoryNav.sportsFitness} />

      <TopDeals
        title="Dazzling Mega Deals"
        products={topDeals.sportsDazzlingMegaDeals}
        backgroundImage={dazzlingBackgroundBanner}
        className="top-deals-tech"
      />

      <MobilesDeals
        title="Special For The Celebration"
        products={mobilesDeals.grandBrandDhamaka}
        className="appliances-price-drop"
      />

      <TopDeals
        title="Meet Your Vibe"
        products={topDeals.meetYourVibe}
        backgroundImage={meetYourVibeBackgroundBanner}
        className="top-deals-tech"
      />

      <section className="best-budget-wonders-section">
        <h2 className="best-budget-wonders-title">Budget Buys</h2>

        <div className="best-budget-wonders-grid">
          {budgetWonders.sportsBudgetBuys.map((item) => (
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

      <MobilesDeals
        title="Special For The Celebration"
        products={mobilesDeals.festivePremiumPicks}
        className="appliances-price-drop"
      />

      <section className="beauty-budget-combos">
        {/* Top Banner */}
        <img
          src={bestBudgetTopBanner}
          alt="Great gifts, great savings"
          className="beauty-budget-top-banner"
        />

        {/* Six Promotional Images */}
        <div className="beauty-budget-combos-grid toy-baby-budget-combos-grid">
          {giftsSavings.sportsBestBudgetCombos.map((product) => (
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
          src={bestBudgetBottomBanner}
          alt=""
          aria-hidden="true"
          className="beauty-budget-bottom-banner"
        />
      </section>
    </main>
  );
}
