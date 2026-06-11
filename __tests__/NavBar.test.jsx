import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "@/omponents/NavBar";

describe("Navbar", () => {
  describe("renders correctly", () => {
    it("renders the logo image", () => {
      render(<Navbar />);
      const logo = screen.getByAltText("BijliMart");
      expect(logo).toBeInTheDocument();
    });

    it("renders search inputs", () => {
      render(<Navbar />);
      const inputs = screen.getAllByPlaceholderText(/type to start searching/i);
      expect(inputs.length).toBeGreaterThan(0);
    });

    it("renders desktop nav buttons", () => {
      render(<Navbar />);
      // "Offers" appears in both desktop and mobile, so use getAllByText
      const offersTexts = screen.getAllByText("Offers");
      expect(offersTexts.length).toBeGreaterThanOrEqual(1);

      const ramadanTexts = screen.getAllByText("Ramadan Deal");
      expect(ramadanTexts.length).toBeGreaterThanOrEqual(1);

      const accountTexts = screen.getAllByText("Account");
      expect(accountTexts.length).toBeGreaterThanOrEqual(1);
    });

    it("renders Add Product link", () => {
      render(<Navbar />);
      expect(screen.getByText("Add Product")).toBeInTheDocument();
    });

    it("renders cart button with count 0", () => {
      render(<Navbar />);
      const counts = screen.getAllByText("0");
      expect(counts.length).toBeGreaterThanOrEqual(1);
    });

    it("renders logo link pointing to home", () => {
      render(<Navbar />);
      const logoLink = screen.getByAltText("BijliMart").closest("a");
      expect(logoLink).toHaveAttribute("href", "/");
    });

    it("renders Add Product link pointing to /addProduct", () => {
      render(<Navbar />);
      const addProductLink = screen.getByText("Add Product").closest("a");
      expect(addProductLink).toHaveAttribute("href", "/addProduct");
    });

    it("renders Latest Offers subtitle", () => {
      render(<Navbar />);
      const subtitles = screen.getAllByText("Latest Offers");
      expect(subtitles.length).toBeGreaterThanOrEqual(1);
    });

    it("renders Product Management subtitle", () => {
      render(<Navbar />);
      expect(screen.getByText("Product Management")).toBeInTheDocument();
    });
  });

  describe("mobile menu toggle", () => {
    it("hamburger button click toggles menu state", async () => {
      const user = userEvent.setup();
      render(<Navbar />);

      // The mobile menu div — find the div that contains mobile-only buttons
      const mobileMenuDiv = screen.getByText("Register or Login")
        .closest(".lg\\:hidden");
      expect(mobileMenuDiv).toBeInTheDocument();

      // Initially should have max-h-0 (collapsed)
      expect(mobileMenuDiv.className).toContain("max-h-0");

      // Click hamburger (first button in the component)
      const buttons = screen.getAllByRole("button");
      const hamburger = buttons[0];
      await user.click(hamburger);

      // After click, should have max-h-[300px] (expanded)
      expect(mobileMenuDiv.className).toContain("max-h-[300px]");
    });

    it("toggles mobile menu closed after second click", async () => {
      const user = userEvent.setup();
      render(<Navbar />);

      const mobileMenuDiv = screen.getByText("Register or Login")
        .closest(".lg\\:hidden");

      const buttons = screen.getAllByRole("button");
      const hamburger = buttons[0];

      // Open
      await user.click(hamburger);
      expect(mobileMenuDiv.className).toContain("max-h-[300px]");

      // Close
      await user.click(hamburger);
      expect(mobileMenuDiv.className).toContain("max-h-0");
    });

    it("mobile menu contains Offers, Ramadan Deal, Account", () => {
      render(<Navbar />);

      // Mobile menu is inside the lg:hidden div
      const mobileMenuDiv = screen.getByText("Register or Login")
        .closest(".lg\\:hidden");

      expect(mobileMenuDiv).toHaveTextContent("Offers");
      expect(mobileMenuDiv).toHaveTextContent("Ramadan Deal");
      expect(mobileMenuDiv).toHaveTextContent("Account");
    });
  });
});
