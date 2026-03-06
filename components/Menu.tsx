"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag?: string;
};

type MenuCategory = {
  label: string;
  items: MenuItem[];
};

const menuData: MenuCategory[] = [
  {
    label: "Starters",
    items: [
      {
        name: "Saffron Bisque",
        description: "Velvety lobster bisque, saffron cream, micro herbs, toasted brioche",
        price: "$22",
        tag: "Chef's Pick",
      },
      {
        name: "Spiced Tuna Tartare",
        description: "Yellowfin tuna, harissa oil, avocado cream, sesame crisp",
        price: "$28",
      },
      {
        name: "Truffle Arancini",
        description: "Aged parmesan, black truffle, roasted garlic aioli",
        price: "$18",
      },
      {
        name: "Burrata & Heirloom",
        description: "Fresh burrata, heirloom tomatoes, basil oil, aged balsamic",
        price: "$20",
        tag: "Seasonal",
      },
    ],
  },
  {
    label: "Mains",
    items: [
      {
        name: "Wagyu Striploin",
        description: "A5 Wagyu, red wine jus, bone marrow butter, crispy shallots",
        price: "$95",
        tag: "Signature",
      },
      {
        name: "Pan-Seared Sea Bass",
        description: "Fennel purée, citrus beurre blanc, caperberries, dill oil",
        price: "$58",
      },
      {
        name: "Lamb Rack Masala",
        description: "French-trimmed rack, spiced crust, mint raita, pomegranate jus",
        price: "$72",
        tag: "Chef's Pick",
      },
      {
        name: "Wild Mushroom Risotto",
        description: "Arborio rice, porcini, chanterelles, aged Parmigiano-Reggiano",
        price: "$44",
      },
    ],
  },
  {
    label: "Desserts",
    items: [
      {
        name: "Dark Chocolate Fondant",
        description: "70% Valrhona, salted caramel core, vanilla bean ice cream",
        price: "$18",
        tag: "Signature",
      },
      {
        name: "Cardamom Crème Brûlée",
        description: "Slow-set custard, cardamom, caramelised sugar, pistachio dust",
        price: "$16",
      },
      {
        name: "Mango Saffron Panna Cotta",
        description: "Set cream, Alphonso mango coulis, edible gold, mint",
        price: "$17",
      },
      {
        name: "Cheese Selection",
        description: "Three artisan cheeses, house chutney, quince, candied walnuts",
        price: "$24",
      },
    ],
  },
  {
    label: "Drinks",
    items: [
      {
        name: "Urban Negroni",
        description: "House-infused gin, Campari, rose vermouth, orange peel",
        price: "$18",
        tag: "Signature",
      },
      {
        name: "Smoked Old Fashioned",
        description: "Bourbon, cherry wood smoke, demerara, Angostura bitters",
        price: "$20",
      },
      {
        name: "Jasmine Spritz",
        description: "Elderflower liqueur, jasmine tea, prosecco, lemon",
        price: "$16",
      },
      {
        name: "Spiced Mule",
        description: "Vodka, ginger beer, cardamom syrup, lime, candied ginger",
        price: "$15",
      },
    ],
  },
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id="menu"
      className="py-32 px-6"
      style={{ backgroundColor: "var(--dark-card)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.35em] uppercase mb-4"
            style={{ color: "var(--gold)" }}
          >
            Culinary Experience
          </p>
          <h2
            className="text-4xl md:text-5xl font-light"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Our Menu
          </h2>
          <div
            className="mx-auto mt-6"
            style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }}
          />
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-0 mb-16 overflow-x-auto">
          {menuData.map((cat, i) => (
            <button
              key={cat.label}
              onClick={() => setActiveTab(i)}
              className="px-8 py-3 text-xs tracking-widest uppercase transition-all duration-200 whitespace-nowrap"
              style={{
                color: activeTab === i ? "#0a0a0a" : "var(--text-muted)",
                backgroundColor:
                  activeTab === i ? "var(--gold)" : "transparent",
                border: "1px solid",
                borderColor: activeTab === i ? "var(--gold)" : "var(--dark-border)",
                marginLeft: i > 0 ? "-1px" : 0,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Items grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="grid md:grid-cols-2 gap-px"
            style={{ backgroundColor: "var(--dark-border)" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
          >
            {menuData[activeTab].items.map((item, i) => (
              <motion.div
                key={item.name}
                className="p-8 flex justify-between gap-6"
                style={{ backgroundColor: "var(--dark-card)" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3
                      className="text-lg font-medium"
                      style={{ fontFamily: "var(--font-playfair), serif" }}
                    >
                      {item.name}
                    </h3>
                    {item.tag && (
                      <span
                        className="text-xs px-2 py-0.5 tracking-wider uppercase"
                        style={{
                          border: "1px solid var(--gold)",
                          color: "var(--gold)",
                        }}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.description}
                  </p>
                </div>
                <p
                  className="text-lg font-light shrink-0"
                  style={{
                    fontFamily: "var(--font-playfair), serif",
                    color: "var(--gold)",
                  }}
                >
                  {item.price}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <p
          className="text-center text-xs mt-8 tracking-wider"
          style={{ color: "var(--text-muted)" }}
        >
          All prices are exclusive of tax &bull; Seasonal menus may vary
        </p>
      </div>
    </section>
  );
}
