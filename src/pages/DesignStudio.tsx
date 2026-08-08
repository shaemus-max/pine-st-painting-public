import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette } from "lucide-react";
import { ColorConsultationBlock } from "@/components/ColorConsultationBlock";
import { SEO } from "@/seo/SEO";


const CATEGORIES = ["All", "Kitchens", "Living Rooms", "Bedrooms", "Exteriors", "Bathrooms", "Dining Rooms"];
const VIBES = ["All", "Warm Neutrals", "Moody & Dark", "Earthy & Organic", "Crisp & Clean"];

type PaletteColor = {
  name: string;
  hex: string;
  brand: string;
};

type DesignStudioItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  roomType: string;
  vibe: string;
  palette: PaletteColor[];
};

const STUDIO_ITEMS: DesignStudioItem[] = [
  // Kitchens
  {
    id: "k1",
    title: "The Accessible Beige Kitchen",
    description: "A warm, inviting kitchen space anchored by soft beige cabinetry and crisp white trim.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/4d527c06-a708-40b7-9055-666f251e6a1b.png",
    roomType: "Kitchens",
    vibe: "Warm Neutrals",
    palette: [
      { name: "Accessible Beige", hex: "#D5CBBD", brand: "Sherwin Williams" },
      { name: "Universal Gray", hex: "#C8C8C0", brand: "Dulux Canada" },
      { name: "Alabaster", hex: "#ECEBE4", brand: "Sherwin Williams" },
      { name: "Urbane Bronze", hex: "#54504A", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "k2",
    title: "The Peppercorn Kitchen",
    description: "A dramatic luxury kitchen with charcoal black cabinets, dark wood accents, and moody lighting.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/ba449656-09c4-4924-8332-2a7ee2fa6d21.png",
    roomType: "Kitchens",
    vibe: "Moody & Dark",
    palette: [
      { name: "Peppercorn", hex: "#585858", brand: "Sherwin Williams" },
      { name: "Tricorn Black", hex: "#2F2F30", brand: "Sherwin Williams" },
      { name: "Snowbound", hex: "#EDEAE4", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "k3",
    title: "The Clary Sage Kitchen",
    description: "An organic modern kitchen with sage green cabinets and natural oak wood textures.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/a9330da6-29cf-422b-9838-34b60085f01e.png",
    roomType: "Kitchens",
    vibe: "Earthy & Organic",
    palette: [
      { name: "Clary Sage", hex: "#A8AFA1", brand: "Sherwin Williams" },
      { name: "Shoji White", hex: "#E6DFD3", brand: "Sherwin Williams" },
      { name: "Urbane Bronze", hex: "#54504A", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "k4",
    title: "The Chantilly Lace Kitchen",
    description: "A pristine all-white luxury kitchen with bright natural light and white shaker cabinets.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/6a87b7c3-914b-4307-bd60-350a1cc9e654.png",
    roomType: "Kitchens",
    vibe: "Crisp & Clean",
    palette: [
      { name: "Chantilly Lace", hex: "#F4F6F1", brand: "Benjamin Moore" },
      { name: "Delicate White", hex: "#F2F3EE", brand: "Dulux Canada" },
      { name: "Decorator's White", hex: "#EBECE8", brand: "Benjamin Moore" },
      { name: "Wrought Iron", hex: "#4A4A4B", brand: "Benjamin Moore" }
    ]
  },
  // Living Rooms
  {
    id: "l1",
    title: "The Edgecomb Gray Lounge",
    description: "A perfectly balanced transitional living room using the ultimate greige for a warm, sophisticated backdrop.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/ec862c5d-3d04-4b98-a0eb-4be0867b21d6.png",
    roomType: "Living Rooms",
    vibe: "Warm Neutrals",
    palette: [
      { name: "Edgecomb Gray", hex: "#D9D3C5", brand: "Benjamin Moore" },
      { name: "Ancestral", hex: "#E3DFD5", brand: "Dulux Canada" },
      { name: "Simply White", hex: "#F6F6F1", brand: "Benjamin Moore" },
      { name: "Salamander", hex: "#1B2A26", brand: "Benjamin Moore" }
    ]
  },
  {
    id: "l2",
    title: "The Hale Navy Living Room",
    description: "A dramatic, moody living space featuring deep navy walls paired with stark white ceilings and trim.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/8686c4ec-1299-4bd5-8901-aba6b86eb2b1.png",
    roomType: "Living Rooms",
    vibe: "Moody & Dark",
    palette: [
      { name: "Hale Navy", hex: "#2C3E50", brand: "Benjamin Moore" },
      { name: "Chantilly Lace", hex: "#F4F6F1", brand: "Benjamin Moore" },
      { name: "Revere Pewter", hex: "#CBC6B8", brand: "Benjamin Moore" }
    ]
  },
  {
    id: "l3",
    title: "The Rosemary Lounge",
    description: "A natural earthy living room with olive green walls, terracotta accents, and natural wood.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/5c347887-9bcb-48e2-b583-017fb3b81c9c.png",
    roomType: "Living Rooms",
    vibe: "Earthy & Organic",
    palette: [
      { name: "Rosemary", hex: "#6D715F", brand: "Sherwin Williams" },
      { name: "Alabaster", hex: "#ECEBE4", brand: "Sherwin Williams" },
      { name: "Cavern Clay", hex: "#A66352", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "l4",
    title: "The Pure White Living Space",
    description: "A bright airy living room with stark white walls, minimalist decor, and large windows.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/1b44d34c-f170-4001-ac67-d061f22c20ce.png",
    roomType: "Living Rooms",
    vibe: "Crisp & Clean",
    palette: [
      { name: "Pure White", hex: "#EDECE6", brand: "Sherwin Williams" },
      { name: "Iron Ore", hex: "#434341", brand: "Sherwin Williams" },
      { name: "Agreeable Gray", hex: "#D1CBC1", brand: "Sherwin Williams" }
    ]
  },
  // Bedrooms
  {
    id: "b1",
    title: "The Agreeable Gray Bedroom",
    description: "A serene bedroom with warm taupe walls, plush beige bedding, and soft morning light.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/6dddca48-bd01-46c8-ae75-2b7f132699d6.png",
    roomType: "Bedrooms",
    vibe: "Warm Neutrals",
    palette: [
      { name: "Agreeable Gray", hex: "#D1CBC1", brand: "Sherwin Williams" },
      { name: "Snowbound", hex: "#EDEAE4", brand: "Sherwin Williams" },
      { name: "Black Fox", hex: "#4A433D", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "b2",
    title: "The Iron Ore Retreat",
    description: "A luxurious dark bedroom with deep charcoal walls, moody ambient lighting, and rich textiles.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/8bfa82dc-77d9-47c5-84df-9cbe36af03ed.png",
    roomType: "Bedrooms",
    vibe: "Moody & Dark",
    palette: [
      { name: "Iron Ore", hex: "#434341", brand: "Sherwin Williams" },
      { name: "Extra White", hex: "#EEF0EB", brand: "Sherwin Williams" },
      { name: "Dorian Gray", hex: "#ACAA9F", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "b3",
    title: "The Evergreen Fog Retreat",
    description: "An earthy, organic bedroom that brings the outdoors in with soft, muted green tones.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/b58e5a58-38ca-4753-9f86-c922962fc42c.png",
    roomType: "Bedrooms",
    vibe: "Earthy & Organic",
    palette: [
      { name: "Evergreen Fog", hex: "#959B8C", brand: "Sherwin Williams" },
      { name: "Pure White", hex: "#EDECE6", brand: "Sherwin Williams" },
      { name: "Tricorn Black", hex: "#2F2F30", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "b4",
    title: "The High Reflective White Room",
    description: "A crisp white minimalist bedroom, bright and airy, with clean lines.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/4b0c331a-a63d-4647-80ac-71fe3e0f7b59.png",
    roomType: "Bedrooms",
    vibe: "Crisp & Clean",
    palette: [
      { name: "High Reflective White", hex: "#F3F4F1", brand: "Sherwin Williams" },
      { name: "Repose Gray", hex: "#CCC9C0", brand: "Sherwin Williams" },
      { name: "Black Magic", hex: "#323131", brand: "Sherwin Williams" }
    ]
  },
  // Exteriors
  {
    id: "e1",
    title: "The Shoji White Exterior",
    description: "A beautiful suburban home exterior painted in warm beige and cream, well-landscaped.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/60f8dd26-c732-4ea2-9c80-c98f6a99ca6f.png",
    roomType: "Exteriors",
    vibe: "Warm Neutrals",
    palette: [
      { name: "Shoji White", hex: "#E6DFD3", brand: "Sherwin Williams" },
      { name: "Urbane Bronze", hex: "#54504A", brand: "Sherwin Williams" },
      { name: "Accessible Beige", hex: "#D5CBBD", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "e2",
    title: "The Kendall Charcoal Modern",
    description: "A modern home exterior painted in dark charcoal and black, striking architecture.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/b2946e8e-2cad-4e83-9a16-b668285a748c.png",
    roomType: "Exteriors",
    vibe: "Moody & Dark",
    palette: [
      { name: "Kendall Charcoal", hex: "#525251", brand: "Benjamin Moore" },
      { name: "Wrought Iron", hex: "#4A4A4B", brand: "Benjamin Moore" },
      { name: "White Dove", hex: "#F0EFE6", brand: "Benjamin Moore" }
    ]
  },
  {
    id: "e3",
    title: "The Retreat Exterior",
    description: "A craftsman home exterior painted in earthy olive green with natural wood accents.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/ada5a9c2-7a48-4b5e-b9ea-78eb27e5cec9.png",
    roomType: "Exteriors",
    vibe: "Earthy & Organic",
    palette: [
      { name: "Retreat", hex: "#76796E", brand: "Sherwin Williams" },
      { name: "Alabaster", hex: "#ECEBE4", brand: "Sherwin Williams" },
      { name: "Black Fox", hex: "#4A433D", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "e4",
    title: "The Classic White Exterior",
    description: "A crisp, clean exterior presentation with stark white siding and high-contrast black accents.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/cda6ec52-d6c3-412f-8103-372cd4ea7cf3.png",
    roomType: "Exteriors",
    vibe: "Crisp & Clean",
    palette: [
      { name: "White Dove", hex: "#F0EFE6", brand: "Benjamin Moore" },
      { name: "Wrought Iron", hex: "#4A4A4B", brand: "Benjamin Moore" },
      { name: "Kendall Charcoal", hex: "#525251", brand: "Benjamin Moore" }
    ]
  },
  // Bathrooms
  {
    id: "ba1",
    title: "The Natural Choice Bath",
    description: "A spa-like luxury bathroom with warm beige walls, travertine tile, and soft lighting.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/cc2c689f-872b-4ddc-9733-35e03f95fc34.png",
    roomType: "Bathrooms",
    vibe: "Warm Neutrals",
    palette: [
      { name: "Natural Choice", hex: "#E3DBCB", brand: "Sherwin Williams" },
      { name: "Alabaster", hex: "#ECEBE4", brand: "Sherwin Williams" },
      { name: "Urbane Bronze", hex: "#54504A", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "ba2",
    title: "The Cyberspace Bath",
    description: "A dramatic modern bathroom with dark slate walls, matte black fixtures, and moody lighting.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/b6511e54-eda6-45cb-b1c6-921b2cb8b450.png",
    roomType: "Bathrooms",
    vibe: "Moody & Dark",
    palette: [
      { name: "Cyberspace", hex: "#43474B", brand: "Sherwin Williams" },
      { name: "Extra White", hex: "#EEF0EB", brand: "Sherwin Williams" },
      { name: "Iron Ore", hex: "#434341", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "ba3",
    title: "The Sea Salt Bath",
    description: "A spa-like bathroom oasis featuring soft, coastal green-gray walls and bright white millwork.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/c743bb16-c6f3-495c-8038-21e0bf5682bc.png",
    roomType: "Bathrooms",
    vibe: "Earthy & Organic",
    palette: [
      { name: "Sea Salt", hex: "#CDD2CA", brand: "Sherwin Williams" },
      { name: "Extra White", hex: "#EEF0EB", brand: "Sherwin Williams" },
      { name: "Iron Ore", hex: "#434341", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "ba4",
    title: "The Decorator's White Bath",
    description: "A pristine white marble bathroom, bright natural light, crisp white walls.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/caaa4b1f-8780-470a-ae6a-7200e19fa3a8.png",
    roomType: "Bathrooms",
    vibe: "Crisp & Clean",
    palette: [
      { name: "Decorator's White", hex: "#EBECE8", brand: "Benjamin Moore" },
      { name: "Chantilly Lace", hex: "#F4F6F1", brand: "Benjamin Moore" },
      { name: "Wrought Iron", hex: "#4A4A4B", brand: "Benjamin Moore" }
    ]
  },
  // Dining Rooms
  {
    id: "d1",
    title: "The Shiitake Dining Room",
    description: "An elegant dining room with warm greige walls, oak dining table, and soft lighting.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/141aac03-f9fe-4817-8918-289343eb12e6.png",
    roomType: "Dining Rooms",
    vibe: "Warm Neutrals",
    palette: [
      { name: "Shiitake", hex: "#C7BEB0", brand: "Sherwin Williams" },
      { name: "Snowbound", hex: "#EDEAE4", brand: "Sherwin Williams" },
      { name: "Black Fox", hex: "#4A433D", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "d2",
    title: "The Brinjal Dining Room",
    description: "A dramatic dining room with deep plum dark walls, modern chandelier, and moody lighting.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/9f0d4431-ad78-4e1d-ac14-0192a81ba21c.png",
    roomType: "Dining Rooms",
    vibe: "Moody & Dark",
    palette: [
      { name: "Brinjal", hex: "#4A323A", brand: "Farrow & Ball" },
      { name: "Wimborne White", hex: "#F2F0E5", brand: "Farrow & Ball" },
      { name: "Pitch Black", hex: "#2A2928", brand: "Farrow & Ball" }
    ]
  },
  {
    id: "d3",
    title: "The Cavern Clay Dining Room",
    description: "A natural dining room with terracotta walls, rustic wood table, and organic textures.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/556ba25e-3fd3-4214-91d8-0c979cda48fd.png",
    roomType: "Dining Rooms",
    vibe: "Earthy & Organic",
    palette: [
      { name: "Cavern Clay", hex: "#A66352", brand: "Sherwin Williams" },
      { name: "Alabaster", hex: "#ECEBE4", brand: "Sherwin Williams" },
      { name: "Urbane Bronze", hex: "#54504A", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "d4",
    title: "The Simply White Dining Room",
    description: "A bright minimalist dining room with crisp white walls, modern furniture, and an airy feel.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/484203cf-298f-4f7d-a6ba-ab6386902475.png",
    roomType: "Dining Rooms",
    vibe: "Crisp & Clean",
    palette: [
      { name: "Simply White", hex: "#F6F6F1", brand: "Benjamin Moore" },
      { name: "Classic Gray", hex: "#DFDBD2", brand: "Benjamin Moore" },
      { name: "Black Beauty", hex: "#2E2D2C", brand: "Benjamin Moore" }
    ]
  },
  {
    id: "k5",
    title: "The Canvas Tan Kitchen",
    description: "A welcoming suburban kitchen featuring soft tan cabinetry and inviting neutral tones.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/f998e791-0d06-4203-bc77-9e02be84c5b6.png",
    roomType: "Kitchens",
    vibe: "Warm Neutrals",
    palette: [
      { name: "Canvas Tan", hex: "#D6CEBF", brand: "Sherwin Williams" },
      { name: "Creamy", hex: "#EBE6D9", brand: "Sherwin Williams" },
      { name: "Tiki Hut", hex: "#6A584A", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "k6",
    title: "The Naval Kitchen",
    description: "A striking kitchen design with deep navy blue cabinets against warm wood accents.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/004ec973-be93-4cfc-8c8a-892b0a2423e0.png",
    roomType: "Kitchens",
    vibe: "Moody & Dark",
    palette: [
      { name: "Naval", hex: "#2F3D4C", brand: "Sherwin Williams" },
      { name: "Extra White", hex: "#EEF0EB", brand: "Sherwin Williams" },
      { name: "Moth Wing", hex: "#A89A88", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "k7",
    title: "The Retreat Kitchen",
    description: "An earthy, grounded kitchen featuring muted green tones and natural oak textures.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/3f24f5c4-c318-4b0c-a833-e2350e43d383.png",
    roomType: "Kitchens",
    vibe: "Earthy & Organic",
    palette: [
      { name: "Retreat", hex: "#76796E", brand: "Sherwin Williams" },
      { name: "Alabaster", hex: "#ECEBE4", brand: "Sherwin Williams" },
      { name: "Antler Velvet", hex: "#A98E75", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "k8",
    title: "The High Reflective Kitchen",
    description: "A brilliantly bright kitchen with crisp white shaker cabinets and clean lines.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/979d5990-0674-4c32-b6c3-778f7161527b.png",
    roomType: "Kitchens",
    vibe: "Crisp & Clean",
    palette: [
      { name: "High Reflective White", hex: "#F3F4F1", brand: "Sherwin Williams" },
      { name: "Repose Gray", hex: "#CCC9C0", brand: "Sherwin Williams" },
      { name: "Iron Ore", hex: "#434341", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "l5",
    title: "The Revere Pewter Living Room",
    description: "A comfortable, transitional living space painted in the perfect warm greige.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/ee90f901-0a1e-42b1-86cd-f9154a766896.png",
    roomType: "Living Rooms",
    vibe: "Warm Neutrals",
    palette: [
      { name: "Revere Pewter", hex: "#CBC6B8", brand: "Benjamin Moore" },
      { name: "White Dove", hex: "#F0EFE6", brand: "Benjamin Moore" },
      { name: "Chelsea Gray", hex: "#88867E", brand: "Benjamin Moore" }
    ]
  },
  {
    id: "l6",
    title: "The Wrought Iron Lounge",
    description: "A sophisticated dark living room with deep charcoal walls and cozy ambient lighting.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/9bec37ad-8cef-4aaa-b17e-d75cef441774.png",
    roomType: "Living Rooms",
    vibe: "Moody & Dark",
    palette: [
      { name: "Wrought Iron", hex: "#4A4A4B", brand: "Benjamin Moore" },
      { name: "Simply White", hex: "#F6F6F1", brand: "Benjamin Moore" },
      { name: "Edgecomb Gray", hex: "#D9D3C5", brand: "Benjamin Moore" }
    ]
  },
  {
    id: "l7",
    title: "The Svelte Sage Living Space",
    description: "An inviting living room bringing the outdoors in with soft, earthy green tones.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/16604782-e0ab-442b-8107-3424924e7f75.png",
    roomType: "Living Rooms",
    vibe: "Earthy & Organic",
    palette: [
      { name: "Svelte Sage", hex: "#A6AB9A", brand: "Sherwin Williams" },
      { name: "Shoji White", hex: "#E6DFD3", brand: "Sherwin Williams" },
      { name: "Rookwood Dark Brown", hex: "#433A33", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "l8",
    title: "The Extra White Living Room",
    description: "A minimalist, bright living space with pristine white walls and crisp detailing.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/b94f596d-558a-466f-b4c6-abffd8758e81.png",
    roomType: "Living Rooms",
    vibe: "Crisp & Clean",
    palette: [
      { name: "Extra White", hex: "#EEF0EB", brand: "Sherwin Williams" },
      { name: "Mindful Gray", hex: "#BCB6AC", brand: "Sherwin Williams" },
      { name: "Tricorn Black", hex: "#2F2F30", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "b5",
    title: "The Pale Oak Bedroom",
    description: "A tranquil bedroom retreat featuring soft, warm taupe walls and cozy bedding.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/7e260317-0b27-4546-a2af-348f8284ab7d.png",
    roomType: "Bedrooms",
    vibe: "Warm Neutrals",
    palette: [
      { name: "Pale Oak", hex: "#DFD8CD", brand: "Benjamin Moore" },
      { name: "Chantilly Lace", hex: "#F4F6F1", brand: "Benjamin Moore" },
      { name: "Kendall Charcoal", hex: "#525251", brand: "Benjamin Moore" }
    ]
  },
  {
    id: "b6",
    title: "The Slate Tile Bedroom",
    description: "A moody, luxurious bedroom with deep slate walls and rich, layered textiles.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/2ac39e64-5fee-4c85-8e86-be7c5fb5aec9.png",
    roomType: "Bedrooms",
    vibe: "Moody & Dark",
    palette: [
      { name: "Slate Tile", hex: "#565D60", brand: "Sherwin Williams" },
      { name: "Pure White", hex: "#EDECE6", brand: "Sherwin Williams" },
      { name: "Grizzle Gray", hex: "#63635E", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "b7",
    title: "The Soft Fern Retreat",
    description: "A restful bedroom featuring muted sage green walls and natural, organic textures.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/9db43538-c7ec-4c05-80f5-d68e4ba3b70e.png",
    roomType: "Bedrooms",
    vibe: "Earthy & Organic",
    palette: [
      { name: "Soft Fern", hex: "#B8BFA4", brand: "Benjamin Moore" },
      { name: "White Dove", hex: "#F0EFE6", brand: "Benjamin Moore" },
      { name: "Branchport Brown", hex: "#5D493B", brand: "Benjamin Moore" }
    ]
  },
  {
    id: "b8",
    title: "The Snowbound Bedroom",
    description: "A bright, airy bedroom with crisp white walls that beautifully capture morning light.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/c88dae6e-1ac8-46ad-8261-b19aff914f14.png",
    roomType: "Bedrooms",
    vibe: "Crisp & Clean",
    palette: [
      { name: "Snowbound", hex: "#EDEAE4", brand: "Sherwin Williams" },
      { name: "Passive", hex: "#C8C9C6", brand: "Sherwin Williams" },
      { name: "Peppercorn", hex: "#585858", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "e5",
    title: "The Accessible Beige Exterior",
    description: "A welcoming suburban home exterior featuring a beautiful warm beige facade.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/a82a52eb-38dc-4ddd-b043-8a40cf74816e.png",
    roomType: "Exteriors",
    vibe: "Warm Neutrals",
    palette: [
      { name: "Accessible Beige", hex: "#D5CBBD", brand: "Sherwin Williams" },
      { name: "Alabaster", hex: "#ECEBE4", brand: "Sherwin Williams" },
      { name: "Urbane Bronze", hex: "#54504A", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "e6",
    title: "The Iron Ore Modern",
    description: "A striking modern traditional exterior painted in deep, moody charcoal.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/3c9e796e-8433-4b31-93c4-5146d4c2ca34.png",
    roomType: "Exteriors",
    vibe: "Moody & Dark",
    palette: [
      { name: "Iron Ore", hex: "#434341", brand: "Sherwin Williams" },
      { name: "Extra White", hex: "#EEF0EB", brand: "Sherwin Williams" },
      { name: "Dorian Gray", hex: "#ACAA9F", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "e7",
    title: "The Mountain Road Exterior",
    description: "An earthy, organic exterior that blends perfectly with natural landscaping.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/a5b15bc9-7d17-4c9a-83cc-f28097a202f0.png",
    roomType: "Exteriors",
    vibe: "Earthy & Organic",
    palette: [
      { name: "Mountain Road", hex: "#818173", brand: "Sherwin Williams" },
      { name: "Shoji White", hex: "#E6DFD3", brand: "Sherwin Williams" },
      { name: "Black Fox", hex: "#4A433D", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "e8",
    title: "The Alabaster Exterior",
    description: "A classic, crisp white exterior with high-contrast black trim and modern details.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/774dad11-9ada-4be6-92b7-329d2277c8f7.png",
    roomType: "Exteriors",
    vibe: "Crisp & Clean",
    palette: [
      { name: "Alabaster", hex: "#ECEBE4", brand: "Sherwin Williams" },
      { name: "Tricorn Black", hex: "#2F2F30", brand: "Sherwin Williams" },
      { name: "Dovetail", hex: "#8A8680", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "ba5",
    title: "The Natural Linen Bath",
    description: "A serene, spa-like bathroom featuring warm beige walls and natural stone.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/63221da7-75b6-4c64-a923-beefaa06ae88.png",
    roomType: "Bathrooms",
    vibe: "Warm Neutrals",
    palette: [
      { name: "Natural Linen", hex: "#D8CFC0", brand: "Sherwin Williams" },
      { name: "Pure White", hex: "#EDECE6", brand: "Sherwin Williams" },
      { name: "Urbane Bronze", hex: "#54504A", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "ba6",
    title: "The Peppercorn Bath",
    description: "A dramatic, modern bathroom showcasing dark slate tiles and matte black fixtures.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/94789c47-f5ac-480d-b696-286243053e90.png",
    roomType: "Bathrooms",
    vibe: "Moody & Dark",
    palette: [
      { name: "Peppercorn", hex: "#585858", brand: "Sherwin Williams" },
      { name: "Snowbound", hex: "#EDEAE4", brand: "Sherwin Williams" },
      { name: "Tricorn Black", hex: "#2F2F30", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "ba7",
    title: "The Clary Sage Bath",
    description: "An organic oasis featuring soft green walls and beautiful natural wood elements.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/872185e2-2388-4cc0-bb8b-61940095c72e.png",
    roomType: "Bathrooms",
    vibe: "Earthy & Organic",
    palette: [
      { name: "Clary Sage", hex: "#A8AFA1", brand: "Sherwin Williams" },
      { name: "Alabaster", hex: "#ECEBE4", brand: "Sherwin Williams" },
      { name: "Urbane Bronze", hex: "#54504A", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "ba8",
    title: "The Chantilly Lace Bath",
    description: "A pristine, bright bathroom with crisp white marble and brilliant natural light.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/08e467e9-0bb8-4922-9513-a465cb45cf50.png",
    roomType: "Bathrooms",
    vibe: "Crisp & Clean",
    palette: [
      { name: "Chantilly Lace", hex: "#F4F6F1", brand: "Benjamin Moore" },
      { name: "Decorator's White", hex: "#EBECE8", brand: "Benjamin Moore" },
      { name: "Wrought Iron", hex: "#4A4A4B", brand: "Benjamin Moore" }
    ]
  },
  {
    id: "d5",
    title: "The Agreeable Gray Dining Room",
    description: "A warm, inviting dining space perfect for family gatherings, painted in a versatile greige.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/d17e311a-5b90-4310-a8f8-2d003b852ceb.png",
    roomType: "Dining Rooms",
    vibe: "Warm Neutrals",
    palette: [
      { name: "Agreeable Gray", hex: "#D1CBC1", brand: "Sherwin Williams" },
      { name: "Snowbound", hex: "#EDEAE4", brand: "Sherwin Williams" },
      { name: "Black Fox", hex: "#4A433D", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "d6",
    title: "The Hale Navy Dining Room",
    description: "An elegant, moody dining room featuring deep navy walls and sophisticated lighting.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/5ab9f3d9-2057-4a31-a979-da7257c54596.png",
    roomType: "Dining Rooms",
    vibe: "Moody & Dark",
    palette: [
      { name: "Hale Navy", hex: "#2C3E50", brand: "Benjamin Moore" },
      { name: "Chantilly Lace", hex: "#F4F6F1", brand: "Benjamin Moore" },
      { name: "Revere Pewter", hex: "#CBC6B8", brand: "Benjamin Moore" }
    ]
  },
  {
    id: "d7",
    title: "The Rosemary Dining Room",
    description: "An earthy, grounded dining space with deep olive walls and rustic table settings.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/cd653c25-ee74-4667-af93-39e66d871710.png",
    roomType: "Dining Rooms",
    vibe: "Earthy & Organic",
    palette: [
      { name: "Rosemary", hex: "#6D715F", brand: "Sherwin Williams" },
      { name: "Shoji White", hex: "#E6DFD3", brand: "Sherwin Williams" },
      { name: "Cavern Clay", hex: "#A66352", brand: "Sherwin Williams" }
    ]
  },
  {
    id: "d8",
    title: "The Pure White Dining Room",
    description: "A bright, minimalist dining room with crisp white walls and large, airy windows.",
    image: "https://vibe.filesafe.space/1782173157380806648/assets/8cf8207d-4f0b-491f-823f-bc322b9cf983.png",
    roomType: "Dining Rooms",
    vibe: "Crisp & Clean",
    palette: [
      { name: "Pure White", hex: "#EDECE6", brand: "Sherwin Williams" },
      { name: "Iron Ore", hex: "#434341", brand: "Sherwin Williams" },
      { name: "Agreeable Gray", hex: "#D1CBC1", brand: "Sherwin Williams" }
    ]
  }
];

export default function DesignStudio() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedVibe, setSelectedVibe] = useState("All");

  const filteredItems = useMemo(() => {
    return STUDIO_ITEMS.filter((item) => {
      const categoryMatch = selectedCategory === "All" || item.roomType === selectedCategory;
      const vibeMatch = selectedVibe === "All" || item.vibe === selectedVibe;
      return categoryMatch && vibeMatch;
    });
  }, [selectedCategory, selectedVibe]);

  return (
    <div className="pt-24 min-h-screen bg-background">
      <SEO
        title="Design Studio | Colour Palettes &amp; Inspiration | Pine St. Painting"
        description="Explore curated colour palettes and design inspiration for your next painting project, filtered by space and style."
        image="https://vibe.filesafe.space/1782173157380806648/assets/a9330da6-29cf-422b-9838-34b60085f01e.png"
      />
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/30 mix-blend-multiply z-10" />
          <div className="absolute inset-0 w-full h-full">
            <img loading="eager" fetchPriority="high"
              src="https://vibe.filesafe.space/1782173157380806648/assets/a9330da6-29cf-422b-9838-34b60085f01e.png"
              alt="Design Studio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="container relative z-20 px-4 sm:px-6 lg:px-8 mx-auto text-center mt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto bg-black/40 backdrop-blur-md border border-white/10 p-8 md:p-12 shadow-2xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center justify-center p-3 bg-primary/20 rounded-full mb-6"
            >
              <Palette className="w-6 h-6 text-primary" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl font-serif text-white mb-6 uppercase tracking-wide drop-shadow-lg"
            >
              Paint Colour Design Studio for Georgian Bay, Simcoe County & Muskoka Homes
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light drop-shadow-md"
            >
              Explore curated room designs and discover the exact color palettes used to bring these spaces to life. These spaces are carefully selected to help you find the perfect inspiration for your own home.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Color Consultation Block */}
      <ColorConsultationBlock />

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-7xl">

          {/* Filters */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16 pb-8 border-b border-border">
            <div className="space-y-3 w-full md:w-auto">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Filter by Space</h3>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-sm font-medium transition-colors border ${
                      selectedCategory === cat
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground hover:bg-zinc-200/50 border-border"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 w-full md:w-auto">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Filter by Vibe</h3>
              <div className="flex flex-wrap gap-2">
                {VIBES.map((vibe) => (
                  <button
                    key={vibe}
                    onClick={() => setSelectedVibe(vibe)}
                    className={`px-4 py-2 text-sm font-medium transition-colors border ${
                      selectedVibe === vibe
                        ? "bg-foreground text-background border-foreground"
                        : "bg-card text-foreground hover:bg-zinc-200/50 border-border"
                    }`}
                  >
                    {vibe}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery Grid */}
          <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group flex flex-col bg-card border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img loading="lazy"
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-bold uppercase tracking-wider text-zinc-900 shadow-sm">
                        {item.roomType}
                      </span>
                      <span className="px-3 py-1 bg-zinc-900/90 backdrop-blur-sm text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                        {item.vibe}
                      </span>
                    </div>
                  </div>

                  {/* Content & Palette */}
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-2xl font-serif text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground mb-8 line-clamp-2">{item.description}</p>

                    <div className="mt-auto pt-6 border-t border-border">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Get the Palette</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {item.palette.map((color, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div
                              className="w-10 h-10 rounded-full border border-border shadow-inner flex-shrink-0"
                              style={{ backgroundColor: color.hex }}
                            />
                            <div className="overflow-hidden">
                              <p className="text-sm font-bold text-foreground truncate" title={color.name}>{color.name}</p>
                              <p className="text-xs text-muted-foreground uppercase font-mono">{color.hex}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredItems.length === 0 && (
            <div className="text-center py-24">
              <p className="text-xl text-muted-foreground font-serif">No looks found matching your current filters.</p>
              <button
                onClick={() => { setSelectedCategory("All"); setSelectedVibe("All"); }}
                className="mt-6 text-primary hover:text-primary/80 font-medium uppercase tracking-wider text-sm border-b border-primary pb-1"
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
