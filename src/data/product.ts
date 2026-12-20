//headers phones -----------------
import headphone1 from "../../images/headerphone-1.webp";
import headphone2 from "../../images/headerphone-2.webp";
import headphone3 from "../../images/headerphone-3.webp";
import headphone4 from "../../images/headerphone-4.webp";
import headphone5 from "../../images/headerphone-5.webp";
import headphone6 from "../../images/headerphone-6.webp";
import headphone7 from "../../images/headerphone-7.webp";
// chkara ----------------
import chkara1 from "../../images/chkara-1.webp";
import chkara2 from "../../images/chkara-2.webp";
import chkara3 from "../../images/chkara-3.webp";
import chkara4 from "../../images/chkara-4.webp";
import chkara5 from "../../images/chkara-5.webp";
import chkara6 from "../../images/chkara-6.webp";
import chkara7 from "../../images/chkara-7.webp";
//snekers ----------------------
import snekers1 from "../../images/snekers-1.webp";
import snekers2 from "../../images/snekers-2.webp";
import snekers3 from "../../images/snekers-3.webp";
import snekers4 from "../../images/snekers-4.webp";
import snekers5 from "../../images/snekers-5.webp";
import snekers6 from "../../images/snekers-6.webp";
import snekers7 from "../../images/snekers-7.webp";
//swatch -----------------------
import swatch1 from "../../images/watch-1.webp";
import swatch2 from "../../images/watch-2.webp";
import swatch3 from "../../images/watch-3.webp";
import swatch4 from "../../images/watch-4.webp";
import swatch5 from "../../images/watch-5.webp";
import swatch6 from "../../images/watch-6.webp";
import swatch7 from "../../images/watch-7.webp";
//earpuds -----------------------
import earpuds1 from "../../images/earpuds-1.webp";
import earpuds2 from "../../images/earpuds-2.webp";
import earpuds3 from "../../images/earpuds-3.webp";
import earpuds4 from "../../images/earpuds-4.webp";
import earpuds5 from "../../images/earpuds-5.webp";
import earpuds6 from "../../images/earpuds-6.webp";
import earpuds7 from "../../images/earpuds-7.webp";
//importing the type ----------------
import type { products } from "../types/reusedtypes";
const data: products = {
  // Watches -----------------------
  swatch: [
    {
      id: 1,
      name: "Swatch",
      price: 149,
      featured: true,
      category: "swatch",
      description:
        "A stylish watch with a modern design, perfect for everyday wear.",
      image: swatch7,
    },
    {
      id: 2,
      name: "Swatch",
      price: 149,
      featured: false,
      category: "swatch",
      description:
        "A stylish watch with a modern design, perfect for everyday wear.",
      image: swatch1,
    },
    {
      id: 3,
      name: "Swatch",
      price: 149,
      featured: false,
      category: "swatch",
      description:
        "A classic timepiece that adds a touch of elegance to your outfit.",
      image: swatch2,
    },
    {
      id: 4,
      name: "Swatch",
      price: 149,
      featured: false,
      category: "swatch",
      description:
        "A fashionable watch combining a bold look with everyday functionality.",
      image: swatch3,
    },
    {
      id: 5,
      name: "Swatch",
      price: 149,
      featured: false,
      category: "swatch",
      description:
        "A modern accessory designed to complement your everyday style.",
      image: swatch4,
    },
    {
      id: 6,
      name: "Swatch",
      price: 149,
      featured: false,
      category: "swatch",
      description: "A versatile watch with a clean look for any occasion.",
      image: swatch5,
    },
    {
      id: 7,
      name: "Swatch",
      price: 149,
      featured: false,
      category: "swatch",
      description:
        "A contemporary timepiece made to complete your personal style.",
      image: swatch6,
    },
  ],

  // Headphones ---------------------
  headphones: [
    {
      id: 8,
      name: "Headphones",
      price: 129,
      featured: true,
      category: "headphone",
      description:
        "Enjoy clear and immersive audio with headphones designed for everyday listening.",
      image: headphone7,
    },
    {
      id: 9,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description:
        "Enjoy clear and immersive audio with headphones designed for everyday listening.",
      image: headphone1,
    },
    {
      id: 10,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description:
        "Comfortable headphones that make your favorite music more enjoyable.",
      image: headphone2,
    },
    {
      id: 11,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description:
        "Experience rich sound with a stylish and practical headphone design.",
      image: headphone3,
    },
    {
      id: 12,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description: "A great everyday audio companion with a comfortable fit.",
      image: headphone4,
    },
    {
      id: 13,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description: "Enjoy your music in style with a modern headphone design.",
      image: headphone5,
    },
    {
      id: 14,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description: "Designed for convenient listening at home or on the go.",
      image: headphone6,
    },
  ],

  // Bags ---------------------------
  chkara: [
    {
      id: 15,
      name: "Bag",
      price: 149,
      featured: true,
      category: "chkara",
      description:
        "A fashionable bag that adds a stylish touch to your everyday outfit.",
      image: chkara7,
    },
    {
      id: 16,
      name: "Bag",
      price: 149,
      featured: false,
      category: "chkara",
      description:
        "A fashionable bag that adds a stylish touch to your everyday outfit.",
      image: chkara1,
    },
    {
      id: 17,
      name: "Bag",
      price: 149,
      featured: false,
      category: "chkara",
      description:
        "A practical bag designed to carry your essentials in style.",
      image: chkara2,
    },
    {
      id: 18,
      name: "Bag",
      price: 149,
      featured: false,
      category: "chkara",
      description:
        "A versatile accessory that combines everyday convenience with style.",
      image: chkara3,
    },
    {
      id: 19,
      name: "Bag",
      price: 149,
      featured: false,
      category: "chkara",
      description:
        "A modern bag that complements both casual and smart outfits.",
      image: chkara4,
    },
    {
      id: 20,
      name: "Bag",
      price: 149,
      featured: false,
      category: "chkara",
      description: "A stylish everyday bag with a design that stands out.",
      image: chkara5,
    },
    {
      id: 21,
      name: "Bag",
      price: 149,
      featured: false,
      category: "chkara",
      description: "A practical and fashionable bag for your daily essentials.",
      image: chkara6,
    },
  ],

  // Sneakers -----------------------
  snekers: [
    {
      id: 22,
      name: "Sneakers",
      price: 149,
      featured: true,
      category: "snekers",
      description:
        "Comfortable sneakers with a versatile style for everyday wear.",
      image: snekers7,
    },
    {
      id: 23,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description:
        "Comfortable sneakers with a versatile style for everyday wear.",
      image: snekers1,
    },
    {
      id: 24,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description:
        "A stylish pair of sneakers that completes your casual look.",
      image: snekers2,
    },
    {
      id: 25,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description:
        "Everyday sneakers designed to bring comfort and style together.",
      image: snekers3,
    },
    {
      id: 26,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description: "A modern sneaker design that stands out wherever you go.",
      image: snekers4,
    },
    {
      id: 27,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description: "Versatile sneakers made to match your everyday outfits.",
      image: snekers5,
    },
    {
      id: 28,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description: "A casual sneaker style for comfortable everyday movement.",
      image: snekers6,
    },
  ],

  // Earbuds ------------------------
  earpuds: [
    {
      id: 29,
      name: "Earbuds",
      price: 149,
      featured: true,
      category: "earpuds",
      description:
        "Compact wireless earbuds for convenient everyday listening.",
      image: earpuds7,
    },
    {
      id: 30,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description:
        "Compact wireless earbuds for convenient everyday listening.",
      image: earpuds1,
    },
    {
      id: 31,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description:
        "Enjoy your favorite audio with a compact and practical design.",
      image: earpuds2,
    },
    {
      id: 32,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description:
        "A stylish pair of earbuds designed for listening wherever you go.",
      image: earpuds3,
    },
    {
      id: 33,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description:
        "Lightweight earbuds that make everyday listening more convenient.",
      image: earpuds4,
    },
    {
      id: 34,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description:
        "A compact audio companion for music, calls, and daily activities.",
      image: earpuds5,
    },
    {
      id: 35,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description:
        "Modern earbuds with a convenient design for life on the go.",
      image: earpuds6,
    },
  ],
};
export default data;
