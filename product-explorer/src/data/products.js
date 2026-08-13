
const products = [
  {
    slug: "realme",
    name: "Realme 12 Pro+",
    brand: "Realme",
    price: 26999,
    availability: "In Stock",
    category: "Smartphone",
    tag: "RM-014",
    description:
      "A camera-first mid-ranger with a periscope telephoto lens, curved AMOLED display, and fast charging built for everyday hustle.",
    highlights: ["64MP Periscope Zoom Camera", "120Hz Curved AMOLED", "67W SUPERVOOC Charging"],
    accent: "#6C8CFF",
  },
  {
    slug: "samsung",
    name: "Samsung Galaxy S24",
    brand: "Samsung",
    price: 74999,
    availability: "In Stock",
    category: "Smartphone",
    tag: "SG-101",
    description:
      "Samsung's flagship pairs a titanium frame with on-device AI features, a razor-sharp display, and class-leading low-light photography.",
    highlights: ["Galaxy AI Suite", "120Hz Dynamic AMOLED 2X", "Titanium Frame"],
    accent: "#3DDC97",
  },
  {
    slug: "iphone",
    name: "iPhone 15",
    brand: "Apple",
    price: 79900,
    availability: "Limited Stock",
    category: "Smartphone",
    tag: "AP-215",
    description:
      "The iPhone 15 brings the Dynamic Island, a 48MP main camera, and USB-C to Apple's most approachable flagship yet.",
    highlights: ["Dynamic Island", "48MP Main Camera", "USB-C Connector"],
    accent: "#FFB84D",
  },
  {
    slug: "motorola",
    name: "Motorola Edge 50",
    brand: "Motorola",
    price: 29999,
    availability: "In Stock",
    category: "Smartphone",
    tag: "MT-050",
    description:
      "A near-stock Android experience wrapped in a curved pOLED display with an IP68 rating and surprisingly premium build quality.",
    highlights: ["Near-Stock Android", "IP68 Water Resistance", "68W TurboPower Charging"],
    accent: "#FF6F6F",
  },
  {
    slug: "redmi",
    name: "Redmi Note 13 Pro+",
    brand: "Redmi",
    price: 27999,
    availability: "Out of Stock",
    category: "Smartphone",
    tag: "RD-013",
    description:
      "The value king of the segment — a 200MP OIS camera and a flat AMOLED display that punches well above its price bracket.",
    highlights: ["200MP OIS Camera", "1.5K Flat AMOLED", "120W HyperCharge"],
    accent: "#B98CFF",
  },
  {
    slug: "oneplus",
    name: "OnePlus 12R",
    brand: "OnePlus",
    price: 39999,
    availability: "In Stock",
    category: "Smartphone",
    tag: "OP-012",
    description:
      "Flagship-grade performance for less, with Snapdragon 8 Gen 2 power, a 100W charger in the box, and OxygenOS's clean feel.",
    highlights: ["Snapdragon 8 Gen 2", "100W SUPERVOOC Charging", "5500mAh Battery"],
    accent: "#5BD1D7",
  },
];

export default products;

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug.toLowerCase());
}
