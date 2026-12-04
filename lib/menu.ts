// Mindware Restaurant menu — from the "#2. Menu" sheet of the scenario workbook.
// Edit this list to change dishes. `imageQuery` is what we search Unsplash for (with a key);
// `photo` is a hand-picked Unsplash photo of the dish, used otherwise.

export type Category = "pizza" | "steak" | "pasta" | "risotto" | "stew" | "salad" | "drink";

export interface MenuItem {
  id: string;
  name: string;
  nameKo: string;
  category: Category;
  description: string;
  price: number; // KRW
  imageQuery: string;
  photo: string; // Unsplash photo id, used when no API key is set or the search fails
}

export const MENU: MenuItem[] = [
  { id: "margherita-pizza", name: "Margherita Pizza", nameKo: "마르게리타 피자", category: "pizza", description: "The perfect blend of basil, mozzarella cheese, and tomato sauce", price: 17000, imageQuery: "margherita pizza", photo: "1574071318508-1cdbab80d002" },
  { id: "steak-pizza", name: "Steak Pizza", nameKo: "스테이크 피자", category: "pizza", description: "The harmony of beef steak and fresh basil", price: 19000, imageQuery: "steak pizza", photo: "1513104890138-7c749659a591" },
  { id: "sirloin-steak", name: "Sirloin Steak", nameKo: "안심 스테이크", category: "steak", description: "Tenderloin steak made with Grade 1 Hanwoo beef (rare/medium/well-done)", price: 28000, imageQuery: "beef tenderloin steak", photo: "1546964124-0cce460f38ef" },
  { id: "creamy-shrimp-pasta", name: "Creamy Shrimp Pasta", nameKo: "새우크림 파스타", category: "pasta", description: "Cream pasta with jumbo shrimp", price: 15000, imageQuery: "shrimp cream pasta", photo: "1645112411341-6c4fd023714a" },
  { id: "clam-pasta", name: "Clam Pasta", nameKo: "봉골레 파스타", category: "pasta", description: "Oil pasta with fresh clams", price: 13000, imageQuery: "spaghetti vongole clams", photo: "1595295333158-4742f28fbd85" },
  { id: "creamy-pollock-roe-pasta", name: "Creamy Pollock Roe Pasta", nameKo: "명란크림 파스타", category: "pasta", description: "Cream pasta with salted pollock roe", price: 13000, imageQuery: "mentaiko cream pasta", photo: "1579631542720-3a87824fff86" },
  { id: "scallop-spinach-risotto", name: "Scallop and Spinach Risotto", nameKo: "관자시금치 리조또", category: "risotto", description: "Risotto with scallops and spinach", price: 15000, imageQuery: "scallop risotto", photo: "1476124369491-e7addf5db371" },
  { id: "chicken-mushroom-risotto", name: "Chicken and Mushroom Risotto", nameKo: "영계버섯 리조또", category: "risotto", description: "Fusion risotto with chicken and mushrooms", price: 15000, imageQuery: "chicken mushroom risotto", photo: "1633964913295-ceb43826e7c9" },
  { id: "bouillabaisse", name: "Bouillabaisse", nameKo: "부야베스", category: "stew", description: "French-style seafood stew served in Korea", price: 24000, imageQuery: "bouillabaisse seafood stew", photo: "1559847844-5315695dadae" },
  { id: "butternut-squash-salad", name: "Butternut Squash Salad", nameKo: "단호박 샐러드", category: "salad", description: "Creamy, sweet, and nutty butternut squash salad", price: 10000, imageQuery: "butternut squash salad", photo: "1623428187969-5da2dcea5ebf" },
  { id: "tomato-ricotta-salad", name: "Tomato and Ricotta Salad", nameKo: "토마토 리코타 샐러드", category: "salad", description: "The harmony of tangy tomatoes and ricotta cheese", price: 10000, imageQuery: "tomato ricotta salad", photo: "1592417817098-8fd3d9eb14a5" },
  { id: "coca-cola", name: "Coca-Cola", nameKo: "코카콜라", category: "drink", description: "Drink: Coca-Cola", price: 4000, imageQuery: "cola glass ice", photo: "1622483767028-3f66f32aef97" },
];
