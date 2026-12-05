import { Link } from "react-router-dom";

// Slideshow Banner Imports
import PromoSlider from "../components/layout/PromoSlider.jsx";
import { promoBanners } from "../data/promoBanner.js";

import "../styles/Gaming.css";

// Category Navigation Imports
import CategoryNav from "../components/layout/CategoryNav.jsx";
import categoryNav from "../data/categoryNav.js";

import MobilesDeals from "../components/layout/MobilesDeals.jsx";
import mobilesDeals from "../data/mobilesDeals.js";

import BBDCelebrationBanner from "../assets/images/13-Gaming/banner/Banner 1.png";
import FireTVStickBanner from "../assets/images/13-Gaming/banner/Banner 2.webp";
import AllNewController from "../assets/images/13-Gaming/banner/Banner 3.webp";
import dropZoneTopBanner from "../assets/images/13-Gaming/dropZone-BestLootDeals/Top Banner.webp";
import chooseLoadoutTopBanner from "../assets/images/13-Gaming/choosesYourLoadout/Top Banner.webp";
import chooseBattleGroundTopBanner from "../assets/images/13-Gaming/chooseYourBattleground/Top Banner.webp";

import shopByPriceTopBanner from "../assets/images/13-Gaming/shopByPrice/Top Banner.webp";

import giftsSavings from "../data/giftsSavings.js";
import shopByBudget from "../data/shopByBudget.js";

import TopDeals from "../components/layout/TopDeals";
import topDeals from "../data/topDeals";

import topGamingController from "../assets/images/13-Gaming/topGamingControllers/Background Banner.webp";

export default function Gaming() {
  return (
    <main className="gaming-page">
      {/* Slideshow Banners */}
      <PromoSlider banners={promoBanners.gaming} />
      {/* Category Navigation */}
      <CategoryNav categories={categoryNav.gaming} />

      <img
        src={BBDCelebrationBanner}
        alt="BBD Celebration Banner"
        className="BBD-celeb-banner"
      />

      <MobilesDeals
        title="One Stop Gaming"
        products={mobilesDeals.oneStopGaming}
        className="mid-range-deals"
      />

      {/* Gaming Zone Section */}
      <section className="gaming-zone-section">
        <h2 className="gaming-zone-title">Gaming Zone</h2>

        {/* Gaming Zone - Promotional Images */}
        <div className="gaming-zone-grid">
          {giftsSavings.gamingZone.map((product) => (
            <Link
              to={product.link}
              key={product.id}
              className="gaming-zone-link"
            >
              <img
                src={product.image}
                alt={product.alt}
                className="gaming-zone-image"
                loading="lazy"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Slideshow Banners */}
      <PromoSlider
        banners={promoBanners.psSlideShow}
        className="gaming-promo-slider"
      />

      <img
        src={FireTVStickBanner}
        alt="BBD Celebration Banner"
        className="BBD-celeb-banner"
      />

      {/* Slideshow Banners */}
      <PromoSlider
        banners={promoBanners.gamingSlideshow}
        className="gaming-promo-slider"
      />

      <MobilesDeals
        title="One Stop Gaming"
        products={mobilesDeals.gamingEssentials}
        className="mid-range-deals"
      />

      {/* Shop By Price Section */}
      <section className="gaming-shop-by-price-section">
        {/* Shop By Price Top Banner */}
        <div className="gaming-shop-by-price-banner">
          <img
            src={shopByPriceTopBanner}
            alt="Shop By Price"
            className="gaming-shop-by-price-banner-image"
          />
        </div>

        {/* Shop By Price Images */}
        <div className="gaming-shop-by-price-grid">
          {shopByBudget.shopByPrice
            .filter((item) => item.id !== 7)
            .map((item) => (
              <Link
                to={item.link}
                className="gaming-shop-by-price-card"
                key={item.id}
              >
                <img src={item.image} alt={item.alt} loading="lazy" />
              </Link>
            ))}
        </div>
      </section>

      <img
        src={dropZoneTopBanner}
        alt="Shop By Price"
        className="drop-zone-banner"
      />

      <MobilesDeals
        products={mobilesDeals.dropZoneBestLootDeals}
        className="drop-zone-best-deals"
      />

      <TopDeals
        title="Top Gaming Controller"
        backgroundImage={topGamingController}
        products={topDeals.topGamingControllers}
      />
      <TopDeals
        title="Power up - Charging Station"
        products={topDeals.powerUpChargingStation}
        className="gaming-power-up-charging"
      />
      <TopDeals
        title="Mobile Arsenal Accessories"
        products={topDeals.mobileArsenalAccessories}
        className="mobile-arsenal-accessories"
      />

      <img
        src={AllNewController}
        alt="Shop By Price"
        className="drop-zone-banner"
      />

      <img
        src={chooseLoadoutTopBanner}
        alt="Shop By Price"
        className="drop-zone-banner"
      />

      <MobilesDeals
        products={mobilesDeals.chooseYourLoadout}
        className="mid-range-deals"
      />

      <img
        src={chooseBattleGroundTopBanner}
        alt="Shop By Price"
        className="drop-zone-banner"
      />

      <MobilesDeals
        products={mobilesDeals.chooseYourBattleground}
        className="mid-range-deals"
      />
    </main>
  );
}
