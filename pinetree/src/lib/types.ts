export interface Platform {
  name: string;
  fee: string;
  note: string;
  feePct: number;
}

export interface Tool {
  name: string;
  task: string;
}

export interface ProductType {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  priceLow: number;
  priceHigh: number;
  effort: string;
  margin: number;
  platforms: Platform[];
}

export interface Stage {
  key: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  sortOrder: number;
}

export interface StageGuide {
  productSlug: string;
  stageKey: string;
  headline: string;
  tools: Tool[];
  prompt: string;
  deliverable: string;
  duration: string;
  automation: string;
  kpi: string;
}

export interface Catalog {
  products: ProductType[];
  stages: Stage[];
  guides: StageGuide[];
}

export interface PlanStep {
  id: string;
  stageKey: string;
  title: string;
  detail: string;
  done: boolean;
  sortOrder: number;
}

export interface Plan {
  id: string;
  title: string;
  productSlug: string;
  price: number;
  monthlyGoal: number;
  createdAt: string;
  steps: PlanStep[];
}

export interface CreatePlanInput {
  title?: string;
  productSlug: string;
  price: number;
  monthlyGoal: number;
}
