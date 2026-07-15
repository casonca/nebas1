export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  colorName: string;
  colorHex: string;
  backgroundColor: string; // Used for runway spotlight shifts
  imageUrl: string;
  details: string[];
  sizes: string[];
}

export interface LookbookSlide {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  year: string;
  layoutType: "left" | "right" | "center";
}

export interface BrandChapter {
  id: string;
  year: string;
  title: string;
  heading: string;
  paragraphs: string[];
  imageUrl: string;
}

export interface FabricCraft {
  id: string;
  title: string;
  type: string;
  description: string;
  macroUrl: string;
  properties: { label: string; value: string }[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  interactiveType?: "sizing_calculator" | "showroom_booking" | "fabric_care_guide" | "booking_receipt";
  interactiveData?: any;
}
