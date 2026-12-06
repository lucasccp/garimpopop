import airFryer from "@/assets/air-fryer-ilustrativo.webp.asset.json";
import headphones from "@/assets/fone-bluetooth-ilustrativo.webp.asset.json";
import drill from "@/assets/parafusadeira-ilustrativo.webp.asset.json";
import vacuum from "@/assets/robo-aspirador-ilustrativo.webp.asset.json";

/** Illustrative products only; deliberately separate from transactional offers. */
export interface ProductExample {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
}

export const productExamples: ProductExample[] = [
  { id: "air-fryer", name: "Air Fryer", category: "Casa e cozinha", imageUrl: airFryer.url },
  { id: "fone", name: "Fone Bluetooth", category: "Tecnologia", imageUrl: headphones.url },
  { id: "parafusadeira", name: "Parafusadeira", category: "Ferramentas", imageUrl: drill.url },
  { id: "robo", name: "Robô aspirador", category: "Casa e tecnologia", imageUrl: vacuum.url },
];
