const shopByBudget = {
  beauty: [
    {
      id: 1,
      image: new URL(
        "../assets/images/06-Beauty/shopByBudget/01-99.jpg",
        import.meta.url,
      ).href,
      alt: "Beauty products under ₹99",
      link: "/beauty/under-99",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/06-Beauty/shopByBudget/02-299.jpg",
        import.meta.url,
      ).href,
      alt: "Beauty products under ₹299",
      link: "/beauty/under-299",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/06-Beauty/shopByBudget/03-499.jpg",
        import.meta.url,
      ).href,
      alt: "Beauty products under ₹499",
      link: "/beauty/under-499",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/06-Beauty/shopByBudget/04-30%.jpg",
        import.meta.url,
      ).href,
      alt: "Beauty products with minimum 30% off",
      link: "/beauty/minimum-30-off",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/06-Beauty/shopByBudget/05-50%.jpg",
        import.meta.url,
      ).href,
      alt: "Beauty products with minimum 50% off",
      link: "/beauty/minimum-50-off",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/06-Beauty/shopByBudget/06-80%.jpg",
        import.meta.url,
      ).href,
      alt: "Beauty products with minimum 80% off",
      link: "/beauty/minimum-80-off",
    },
  ],

  // Home Page - Best Budget Wonders

  bestBudgetWonders: [
    {
      id: 1,
      image: new URL(
        "../assets/images/07-Home/bestBudgetWonders/01-99.webp",
        import.meta.url,
      ).href,
      alt: "Under ₹99",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/07-Home/bestBudgetWonders/02-199.webp",
        import.meta.url,
      ).href,
      alt: "Under ₹199",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/07-Home/bestBudgetWonders/03-999.webp",
        import.meta.url,
      ).href,
      alt: "Under ₹499",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/07-Home/bestBudgetWonders/04-999.webp",
        import.meta.url,
      ).href,
      alt: "Under ₹999",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/07-Home/bestBudgetWonders/05-50%.webp",
        import.meta.url,
      ).href,
      alt: "Flat 50% Off",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/07-Home/bestBudgetWonders/06-80%.webp",
        import.meta.url,
      ).href,
      alt: "Minimum 80% Off",
    },
  ],

  // Toys & Baby Page - Budget Buys
  budgetBuys: [
    {
      id: 1,
      image: new URL(
        "../assets/images/09-Toys Baby/budgetBuys/01-99.webp",
        import.meta.url,
      ).href,
      alt: "Products Under ₹99",
      link: "/category/toys",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/09-Toys Baby/budgetBuys/02-299.webp",
        import.meta.url,
      ).href,
      alt: "Products Under ₹299",
      link: "/category/toys",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/09-Toys Baby/budgetBuys/03-499.webp",
        import.meta.url,
      ).href,
      alt: "Products Under ₹499",
      link: "/category/toys",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/09-Toys Baby/budgetBuys/04-30 off.webp",
        import.meta.url,
      ).href,
      alt: "30% Off",
      link: "/category/toys",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/09-Toys Baby/budgetBuys/05-50 off.webp",
        import.meta.url,
      ).href,
      alt: "50% Off",
      link: "/category/toys",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/09-Toys Baby/budgetBuys/06-80 off.webp",
        import.meta.url,
      ).href,
      alt: "80% Off",
      link: "/category/toys",
    },
  ],

  // Sports & Fitness Page - Budget Buys
  sportsBudgetBuys: [
    {
      id: 1,
      image: new URL(
        "../assets/images/10-Sports and Fitness/budgetBuys/01-99.webp",
        import.meta.url,
      ).href,
      alt: "Under ₹99",
      link: "/category/sports-fitness",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/10-Sports and Fitness/budgetBuys/02-299.webp",
        import.meta.url,
      ).href,
      alt: "Under ₹299",
      link: "/category/sports-fitness",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/10-Sports and Fitness/budgetBuys/03-499.webp",
        import.meta.url,
      ).href,
      alt: "Under ₹499",
      link: "/category/sports-fitness",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/10-Sports and Fitness/budgetBuys/04-40 off.webp",
        import.meta.url,
      ).href,
      alt: "40% Off",
      link: "/category/sports-fitness",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/10-Sports and Fitness/budgetBuys/05-50 off.webp",
        import.meta.url,
      ).href,
      alt: "50% Off",
      link: "/category/sports-fitness",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/10-Sports and Fitness/budgetBuys/06-70 off.webp",
        import.meta.url,
      ).href,
      alt: "70% Off",
      link: "/category/sports-fitness",
    },
  ],

  // Gaming Page - Shop by Price
  shopByPrice: [
    {
      id: 1,
      image: new URL(
        "../assets/images/13-Gaming/shopByPrice/01-Under500.png",
        import.meta.url,
      ).href,
      alt: "Under ₹500",
      link: "/category/gaming",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/13-Gaming/shopByPrice/02-Under2000.png",
        import.meta.url,
      ).href,
      alt: "Under ₹2,000",
      link: "/category/gaming",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/13-Gaming/shopByPrice/03-Under5000.png",
        import.meta.url,
      ).href,
      alt: "Under ₹5,000",
      link: "/category/gaming",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/13-Gaming/shopByPrice/04-Under10000.png",
        import.meta.url,
      ).href,
      alt: "Under ₹10,000",
      link: "/category/gaming",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/13-Gaming/shopByPrice/05-Under20000.png",
        import.meta.url,
      ).href,
      alt: "Under ₹20,000",
      link: "/category/gaming",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/13-Gaming/shopByPrice/06-Under50000.png",
        import.meta.url,
      ).href,
      alt: "Under ₹50,000",
      link: "/category/gaming",
    },
    {
      id: 7,
      image: new URL(
        "../assets/images/13-Gaming/shopByPrice/Top Banner.webp",
        import.meta.url,
      ).href,
      alt: "Shop By Price Top Banner",
      link: "/category/gaming",
    },
  ],
};

export default shopByBudget;
