import { SCHOOL_PLAN_LABELS, SCHOOL_PLANS_IN_ORDER } from "~services";

export const PLAN_CARD_COPY = {
  title: "Plan",
  description: "What the school is offered. Saved when you change it.",
  label: "Plan",
};

export const PLAN_OPTIONS = SCHOOL_PLANS_IN_ORDER.map((plan) => ({ value: plan, label: SCHOOL_PLAN_LABELS[plan] }));
