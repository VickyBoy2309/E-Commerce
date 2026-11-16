const giftsSavings = {
  topBanner: new URL(
    "../assets/images/06-Beauty/giftsSavings/Top Banner.png",
    import.meta.url,
  ).href,

  bottomBanner: new URL(
    "../assets/images/06-Beauty/giftsSavings/Bottom Banner.webp",
    import.meta.url,
  ).href,

  products: [
    {
      id: 1,
      image: new URL(
        "../assets/images/06-Beauty/giftsSavings/01-Skincare Combos.webp",
        import.meta.url,
      ).href,
      alt: "Skincare combos - Up to 70% Off",
      link: "/beauty/skincare",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/06-Beauty/giftsSavings/02-Haircare Combos.webp",
        import.meta.url,
      ).href,
      alt: "Hair care combos - Up to 80% Off",
      link: "/beauty/hair-care",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/06-Beauty/giftsSavings/03-Bath Combos.webp",
        import.meta.url,
      ).href,
      alt: "Bath combos - Up to 60% Off",
      link: "/beauty/bath",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/06-Beauty/giftsSavings/04-Fragrance Combos.webp",
        import.meta.url,
      ).href,
      alt: "Fragrance combos - Minimum 75% Off",
      link: "/beauty/fragrance",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/06-Beauty/giftsSavings/05-Grooming Kits.webp",
        import.meta.url,
      ).href,
      alt: "Grooming kits - Up to 60% Off",
      link: "/beauty/grooming",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/06-Beauty/giftsSavings/06-Makeup Kits.webp",
        import.meta.url,
      ).href,
      alt: "Makeup kits - Up to 65% Off",
      link: "/beauty/makeup",
    },
  ],

  // Home Page - Branded Price Cuts Section
  brandedPriceCuts: [
    {
      id: 1,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/01-Incco.webp",
        import.meta.url,
      ).href,
      alt: "INGCO",
      link: "/ingco",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/02-Pigeon.webp",
        import.meta.url,
      ).href,
      alt: "Pigeon",
      link: "/pigeon",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/03-Raymond.webp",
        import.meta.url,
      ).href,
      alt: "Raymond",
      link: "/raymond",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/04-Prestige.webp",
        import.meta.url,
      ).href,
      alt: "Prestige",
      link: "/prestige",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/05-Eveready.webp",
        import.meta.url,
      ).href,
      alt: "Eveready",
      link: "/eveready",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/06-Bergner.png",
        import.meta.url,
      ).href,
      alt: "Bergner",
      link: "/bergner",
    },
    {
      id: 7,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/07-Haus&Kindwe.webp",
        import.meta.url,
      ).href,
      alt: "Haus & Kinder",
      link: "/haus-and-kinder",
    },
    {
      id: 8,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/08-Bed Linen.webp",
        import.meta.url,
      ).href,
      alt: "Bed Linen",
      link: "/bed-linen",
    },
    {
      id: 9,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/09-Huesland.webp",
        import.meta.url,
      ).href,
      alt: "Huesland",
      link: "/huesland",
    },
    {
      id: 10,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/10-Plantex.webp",
        import.meta.url,
      ).href,
      alt: "Plantex",
      link: "/plantex",
    },
    {
      id: 11,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/11-Philips.webp",
        import.meta.url,
      ).href,
      alt: "Philips",
      link: "/philips",
    },
    {
      id: 12,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/12-Monte Carlo.webp",
        import.meta.url,
      ).href,
      alt: "Monte Carlo",
      link: "/monte-carlo",
    },
  ],

  // Toys & Baby Page - Best Budget Combos
  bestBudgetCombos: [
    {
      id: 1,
      image: new URL(
        "../assets/images/09-Toys Baby/bestBudgetCombos/01-Pens & Notebooks.webp",
        import.meta.url,
      ).href,
      alt: "Pens & Notebooks",
      link: "/category/stationery",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/09-Toys Baby/bestBudgetCombos/02-Baby Gift Combos.webp",
        import.meta.url,
      ).href,
      alt: "Baby Gift Combos",
      link: "/category/baby-care",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/09-Toys Baby/bestBudgetCombos/03-Soft Toys.webp",
        import.meta.url,
      ).href,
      alt: "Soft Toys",
      link: "/category/toys",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/09-Toys Baby/bestBudgetCombos/04-Diaper Combo Packs.webp",
        import.meta.url,
      ).href,
      alt: "Diaper Combo Packs",
      link: "/category/baby-care",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/09-Toys Baby/bestBudgetCombos/05-Party Decor.webp",
        import.meta.url,
      ).href,
      alt: "Party Decor",
      link: "/category/toys",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/09-Toys Baby/bestBudgetCombos/06-Feeding Utensils.webp",
        import.meta.url,
      ).href,
      alt: "Feeding Utensils",
      link: "/category/baby-care",
    },
  ],

  // Sports & Fitness Page - Best Budget Combos
  sportsBestBudgetCombos: [
  {
    id: 1,
    image: new URL(
      "../assets/images/10-Sports and Fitness/bestBudgetCombos/01-Home gym combos.webp",
      import.meta.url,
    ).href,
    alt: "Home Gym Combos",
    link: "/category/sports-fitness",
  },
  {
    id: 2,
    image: new URL(
      "../assets/images/10-Sports and Fitness/bestBudgetCombos/02-Premium treadmills.webp",
      import.meta.url,
    ).href,
    alt: "Premium Treadmills",
    link: "/category/sports-fitness",
  },
  {
    id: 3,
    image: new URL(
      "../assets/images/10-Sports and Fitness/bestBudgetCombos/03-Badminton kits.webp",
      import.meta.url,
    ).href,
    alt: "Badminton Kits",
    link: "/category/sports-fitness",
  },
  {
    id: 4,
    image: new URL(
      "../assets/images/10-Sports and Fitness/bestBudgetCombos/04-Dumbbells & more.webp",
      import.meta.url,
    ).href,
    alt: "Dumbbells & More",
    link: "/category/sports-fitness",
  },
  {
    id: 5,
    image: new URL(
      "../assets/images/10-Sports and Fitness/bestBudgetCombos/05-Yoga mats.webp",
      import.meta.url,
    ).href,
    alt: "Yoga Mats",
    link: "/category/sports-fitness",
  },
  {
    id: 6,
    image: new URL(
      "../assets/images/10-Sports and Fitness/bestBudgetCombos/06-Kids' favorites.webp",
      import.meta.url,
    ).href,
    alt: "Kids' Favorites",
    link: "/category/sports-fitness",
  },
],
};

export default giftsSavings;
