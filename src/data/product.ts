//headers phones -----------------
import headphone1 from "../../images/headerphone-1.jpg";
import headphone2 from "../../images/headerphone-2.jpg";
import headphone3 from "../../images/headerphone-3.jpg";
import headphone4 from "../../images/headerphone-4.jpg";
import headphone5 from "../../images/headerphone-5.jpg";
import headphone6 from "../../images/headerphone-6.jpg";
import headphone7 from "../../images/headerphone-7.jpg";
import headphone8 from "../../images/headerphone-8.jpg";
// chkara ----------------
import chkara1 from "../../images/chkara-1.jpg";
import chkara2 from "../../images/chkara-2.jpg";
import chkara3 from "../../images/chkara-3.jpg";
import chkara4 from "../../images/chkara-4.jpg";
import chkara5 from "../../images/chkara-5.jpg";
import chkara6 from "../../images/chkara-6.jpg";
import chkara7 from "../../images/chkara-7.jpg";
import chkara8 from "../../images/chkara-8.jpg";
import chkara9 from "../../images/chkara-9.jpg";
//snekers ----------------------
import snekers1 from "../../images/snekers-1.jpg";
import snekers2 from "../../images/snekers-2.jpg";
import snekers3 from "../../images/snekers-3.jpg";
import snekers4 from "../../images/snekers-4.jpg";
import snekers5 from "../../images/snekers-5.jpg";
import snekers6 from "../../images/snekers-6.jpg";
import snekers7 from "../../images/snekers-7.jpg";
import snekers8 from "../../images/snekers-8.jpg";
//swatch -----------------------
import swatch1 from "../../images/watch-1.jpg";
import swatch2 from "../../images/watch-2.jpg";
import swatch3 from "../../images/watch-3.jpg";
import swatch4 from "../../images/watch-4.jpg";
import swatch5 from "../../images/watch-5.jpg";
import swatch6 from "../../images/watch-6.jpg";
//earpuds -----------------------
import earpuds1 from "../../images/earpuds-1.jpg";
import earpuds2 from "../../images/earpuds-2.jpg";
import earpuds3 from "../../images/earpuds-3.jpg";
import earpuds4 from "../../images/earpuds-4.jpg";
import earpuds5 from "../../images/earpuds-5.jpg";
import earpuds6 from "../../images/earpuds-6.jpg";
import earpuds7 from "../../images/earpuds-7.jpg";
import earpuds8 from "../../images/earpuds-8.jpg";
//importing the type ----------------
import type { products } from "../types/typeSvg";
export const data: products = {
  // Watches -----------------------
  swatch: [
    {
      id: 1,
      name: "Swatch",
      price: 149,
      featured: false,
      category: "swatch",
      description:
        "A stylish watch with a modern design, perfect for everyday wear.",
      image: swatch1,
    },
    {
      id: 2,
      name: "Swatch",
      price: 149,
      featured: false,
      category: "swatch",
      description:
        "A classic timepiece that adds a touch of elegance to your outfit.",
      image: swatch2,
    },
    {
      id: 3,
      name: "Swatch",
      price: 149,
      featured: true,
      category: "swatch",
      description:
        "A fashionable watch combining a bold look with everyday functionality.",
      image: swatch3,
    },
    {
      id: 4,
      name: "Swatch",
      price: 149,
      featured: false,
      category: "swatch",
      description:
        "A modern accessory designed to complement your everyday style.",
      image: swatch4,
    },
    {
      id: 5,
      name: "Swatch",
      price: 149,
      featured: false,
      category: "swatch",
      description: "A versatile watch with a clean look for any occasion.",
      image: swatch5,
    },
    {
      id: 6,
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
      id: 7,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description:
        "Enjoy clear and immersive audio with headphones designed for everyday listening.",
      image: headphone1,
    },
    {
      id: 8,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description:
        "Comfortable headphones that make your favorite music more enjoyable.",
      image: headphone2,
    },
    {
      id: 9,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description:
        "Experience rich sound with a stylish and practical headphone design.",
      image: headphone3,
    },
    {
      id: 10,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description: "A great everyday audio companion with a comfortable fit.",
      image: headphone4,
    },
    {
      id: 11,
      name: "Headphones",
      price: 129,
      featured: true,
      category: "headphone",
      description: "Enjoy your music in style with a modern headphone design.",
      image: headphone5,
    },
    {
      id: 12,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description: "Designed for convenient listening at home or on the go.",
      image: headphone6,
    },
    {
      id: 13,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description:
        "A stylish audio accessory for music, entertainment, and daily use.",
      image: headphone7,
    },
    {
      id: 14,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description:
        "A versatile pair of headphones for your everyday listening needs.",
      image: headphone1,
    },
    {
      id: 15,
      name: "Headphones",
      price: 129,
      featured: false,
      category: "headphone",
      description:
        "A modern headphone style that brings comfort and sound together.",
      image: headphone8,
    },
  ],

  // Bags ---------------------------
  chkara: [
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
      featured: true,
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
    {
      id: 22,
      name: "Bag",
      price: 149,
      featured: false,
      category: "chkara",
      description:
        "A timeless bag designed to fit effortlessly into your wardrobe.",
      image: chkara7,
    },
    {
      id: 23,
      name: "Bag",
      price: 149,
      featured: false,
      category: "chkara",
      description:
        "A stylish accessory that brings a polished look to your outfit.",
      image: chkara8,
    },
    {
      id: 24,
      name: "Bag",
      price: 149,
      featured: false,
      category: "chkara",
      description:
        "An everyday bag that balances practical use with modern style.",
      image: chkara9,
    },
  ],

  // Sneakers -----------------------
  snekers: [
    {
      id: 25,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description:
        "Comfortable sneakers with a versatile style for everyday wear.",
      image: snekers1,
    },
    {
      id: 26,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description:
        "A stylish pair of sneakers that completes your casual look.",
      image: snekers2,
    },
    {
      id: 27,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description:
        "Everyday sneakers designed to bring comfort and style together.",
      image: snekers3,
    },
    {
      id: 28,
      name: "Sneakers",
      price: 149,
      featured: true,
      category: "snekers",
      description: "A modern sneaker design that stands out wherever you go.",
      image: snekers4,
    },
    {
      id: 29,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description: "Versatile sneakers made to match your everyday outfits.",
      image: snekers5,
    },
    {
      id: 30,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description: "A casual sneaker style for comfortable everyday movement.",
      image: snekers6,
    },
    {
      id: 31,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description:
        "A fashionable pair of sneakers for a clean and relaxed look.",
      image: snekers7,
    },
    {
      id: 32,
      name: "Sneakers",
      price: 149,
      featured: false,
      category: "snekers",
      description:
        "A versatile sneaker design that fits naturally into your wardrobe.",
      image: snekers8,
    },
  ],

  // Earbuds ------------------------
  earpuds: [
    {
      id: 33,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description:
        "Compact wireless earbuds for convenient everyday listening.",
      image: earpuds1,
    },
    {
      id: 34,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description:
        "Enjoy your favorite audio with a compact and practical design.",
      image: earpuds2,
    },
    {
      id: 35,
      name: "Earbuds",
      price: 149,
      featured: true,
      category: "earpuds",
      description:
        "A stylish pair of earbuds designed for listening wherever you go.",
      image: earpuds3,
    },
    {
      id: 36,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description:
        "Lightweight earbuds that make everyday listening more convenient.",
      image: earpuds4,
    },
    {
      id: 37,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description:
        "A compact audio companion for music, calls, and daily activities.",
      image: earpuds5,
    },
    {
      id: 38,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description:
        "Modern earbuds with a convenient design for life on the go.",
      image: earpuds6,
    },
    {
      id: 39,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description: "A practical wireless listening accessory for everyday use.",
      image: earpuds7,
    },
    {
      id: 40,
      name: "Earbuds",
      price: 149,
      featured: false,
      category: "earpuds",
      description:
        "A sleek and compact design for convenient personal listening.",
      image: earpuds8,
    },
  ],
};
