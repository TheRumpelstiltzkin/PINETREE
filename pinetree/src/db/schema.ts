import {
  pgTable,
  text,
  integer,
  boolean,
  timestamp,
  uuid,
  jsonb,
  real,
} from "drizzle-orm/pg-core";
import type { Platform, Tool } from "@/lib/types";

export const productTypes = pgTable("product_types", {
  slug: text("slug").primaryKey(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  accent: text("accent").notNull(),
  priceLow: integer("price_low").notNull(),
  priceHigh: integer("price_high").notNull(),
  effort: text("effort").notNull(),
  margin: real("margin").notNull(),
  platforms: jsonb("platforms").$type<Platform[]>().notNull(),
  sortOrder: integer("sort_order").notNull(),
});

export const stages = pgTable("stages", {
  key: text("key").primaryKey(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  sortOrder: integer("sort_order").notNull(),
});

export const stageGuides = pgTable("stage_guides", {
  id: uuid("id").defaultRandom().primaryKey(),
  productSlug: text("product_slug")
    .notNull()
    .references(() => productTypes.slug, { onDelete: "cascade" }),
  stageKey: text("stage_key")
    .notNull()
    .references(() => stages.key, { onDelete: "cascade" }),
  headline: text("headline").notNull(),
  tools: jsonb("tools").$type<Tool[]>().notNull(),
  prompt: text("prompt").notNull(),
  deliverable: text("deliverable").notNull(),
  duration: text("duration").notNull(),
  automation: text("automation").notNull(),
  kpi: text("kpi").notNull(),
});

export const plans = pgTable("plans", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  productSlug: text("product_slug")
    .notNull()
    .references(() => productTypes.slug, { onDelete: "cascade" }),
  price: integer("price").notNull(),
  monthlyGoal: integer("monthly_goal").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const planSteps = pgTable("plan_steps", {
  id: uuid("id").defaultRandom().primaryKey(),
  planId: uuid("plan_id")
    .notNull()
    .references(() => plans.id, { onDelete: "cascade" }),
  stageKey: text("stage_key").notNull(),
  title: text("title").notNull(),
  detail: text("detail").notNull(),
  done: boolean("done").default(false).notNull(),
  sortOrder: integer("sort_order").notNull(),
});
