import { describe, expect, it } from "vitest";
import {
  bonuses,
  featuredTestimonials,
  modules,
  outcomes,
  testimonials,
} from "./landing-content";

describe("landing content", () => {
  it("keeps the landing page conversion structure complete", () => {
    expect(outcomes).toHaveLength(4);
    expect(modules).toHaveLength(3);
    expect(bonuses).toHaveLength(4);
  });

  it("has a dedicated testimonials section with specific proof", () => {
    expect(featuredTestimonials).toHaveLength(2);
    expect(testimonials).toHaveLength(3);
    expect(testimonials.every((testimonial) => testimonial.metric.length > 0)).toBe(true);
  });
});

