import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
import CategorySection from "@/omponents/CategorySection";

describe("CategorySection", () => {
  it("renders the section header", () => {
    render(<CategorySection />);
    expect(screen.getByText("Category Section")).toBeInTheDocument();
  });

  it("renders See more button", () => {
    render(<CategorySection />);
    expect(screen.getByText("See more")).toBeInTheDocument();
  });

  it("renders all 16 category names", () => {
    render(<CategorySection />);

    const expectedNames = [
      "TV", "Tablet", "Software", "Server & Storage", "Security",
      "Power", "Phone", "Office Equipment", "Networking", "Monitor",
      "Laptop", "Gaming", "Gadget", "Desktop", "Component", "Camera",
    ];

    expectedNames.forEach((name) => {
      expect(screen.getByText(name)).toBeInTheDocument();
    });
  });

  it("renders counts for each category as badges", () => {
    render(<CategorySection />);

    // Laptop count is 4
    expect(screen.getByText("(4)")).toBeInTheDocument();
    // Desktop count is 5
    expect(screen.getByText("(5)")).toBeInTheDocument();
  });

  it("renders correct number of category items", () => {
    render(<CategorySection />);

    // 16 categories, each with a name label
    const categoryNames = [
      "TV", "Tablet", "Software", "Server & Storage", "Security",
      "Power", "Phone", "Office Equipment", "Networking", "Monitor",
      "Laptop", "Gaming", "Gadget", "Desktop", "Component", "Camera",
    ];

    const renderedNames = categoryNames.filter((name) =>
      screen.queryByText(name)
    );
    expect(renderedNames.length).toBe(16);
  });

  it("renders categories with count badges containing (1) for most items", () => {
    render(<CategorySection />);

    // Most categories have count 1 — there should be many "(1)" badges
    const countOneElements = screen.getAllByText("(1)");
    expect(countOneElements.length).toBe(14); // 16 total - Laptop(4) - Desktop(5) = 14 with count 1
  });
});
