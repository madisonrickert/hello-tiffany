import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AnimatedGreeting from "./animated-greeting";

describe("AnimatedGreeting", () => {
  it("renders an accessible 'Hello Tiffany!' heading", () => {
    render(<AnimatedGreeting />);
    const heading = screen.getByRole("heading", {
      level: 1,
      name: "Hello Tiffany!",
    });
    expect(heading).toBeInTheDocument();
  });

  it("splits the phrase into per-letter spans hidden from assistive tech", () => {
    render(<AnimatedGreeting />);
    const heading = screen.getByRole("heading", { level: 1 });
    const letterSpans = heading.querySelectorAll("span[aria-hidden='true']");
    expect(letterSpans).toHaveLength("Hello Tiffany!".length);
  });

  it("preserves whitespace between words", () => {
    render(<AnimatedGreeting />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent(/^Hello Tiffany!$/);
  });
});
