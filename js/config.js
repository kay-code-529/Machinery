/* ==========================================================================
   SITE SETTINGS: edit this file to update the whole website.
   ========================================================================== */
window.SITE = {
  // Shown in WhatsApp messages
  businessName: "[BUSINESS NAME]",

  // Country code + number, digits only (no +, spaces or leading 0)
  whatsapp: "233XXXXXXXXX",

  /* ------------------------------------------------------------------------
     PRODUCTS: one entry per product. Copy a block to add more.
       name      Product name (also goes into the WhatsApp message)
       category  "equipment" | "machinery" | "parts"
       specs     List of [label, value] pairs, 2-4 is ideal
       status    "available" | "order"
       price     e.g. "GHS 12,000". Leave "" to hide the price.
       image     e.g. "images/drill.jpg". Leave "" to show a placeholder.
       alt       Describe the photo, e.g. "Yellow bench drill, front view"
       featured  true = also shown in the carousel on the home page (4-6 items)
     ------------------------------------------------------------------------ */
  products: [
    { name: "[Equipment Product 1]", category: "equipment",
      specs: [["[Spec]", "[Value]"], ["[Spec]", "[Value]"], ["[Spec]", "[Value]"]],
      status: "available", price: "", image: "", alt: "", featured: true },

    { name: "[Machinery Product 1]", category: "machinery",
      specs: [["[Spec]", "[Value]"], ["[Spec]", "[Value]"], ["[Spec]", "[Value]"]],
      status: "order", price: "", image: "", alt: "", featured: true },

    { name: "[Machine Part 1]", category: "parts",
      specs: [["Fits", "[Model]"], ["[Spec]", "[Value]"], ["[Spec]", "[Value]"]],
      status: "available", price: "", image: "", alt: "", featured: true },

    { name: "[Equipment Product 2]", category: "equipment",
      specs: [["[Spec]", "[Value]"], ["[Spec]", "[Value]"], ["[Spec]", "[Value]"]],
      status: "order", price: "", image: "", alt: "", featured: true },

    { name: "[Machinery Product 2]", category: "machinery",
      specs: [["[Spec]", "[Value]"], ["[Spec]", "[Value]"], ["[Spec]", "[Value]"]],
      status: "available", price: "", image: "", alt: "", featured: true },

    { name: "[Machine Part 2]", category: "parts",
      specs: [["Fits", "[Model]"], ["[Spec]", "[Value]"], ["[Spec]", "[Value]"]],
      status: "available", price: "", image: "", alt: "", featured: false }
  ]
};
