import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CategoryNav from "@/omponents/atagorynav";

describe("CategoryNav", () => {
  describe("renders correctly", () => {
    it("renders all category names", () => {
      render(<CategoryNav />);

      const expectedCategories = [
        "Laptop", "Desktop", "Accessories", "Gaming", "Gadget",
        "Appliance", "Component", "Office Equipment", "Camera",
        "Security", "Networking", "Server & Storage", "Software",
        "Tablet", "TV", "Power",
      ];

      expectedCategories.forEach((name) => {
        expect(screen.getByText(name)).toBeInTheDocument();
      });
    });

    it("renders 16 category buttons", () => {
      render(<CategoryNav />);
      // Each category has a button
      const buttons = screen.getAllByRole("button");
      // 16 top-level category buttons (no dropdown visible yet)
      expect(buttons.length).toBe(16);
    });
  });

  describe("dropdown behavior", () => {
    it("shows dropdown children on mouse enter", () => {
      render(<CategoryNav />);

      const laptopButton = screen.getByText("Laptop");
      const laptopLi = laptopButton.closest("li");

      fireEvent.mouseEnter(laptopLi);

      expect(screen.getByText("Gaming Laptop")).toBeInTheDocument();
      expect(screen.getByText("Business Laptop")).toBeInTheDocument();
    });

    it("hides dropdown on mouse leave", () => {
      render(<CategoryNav />);

      const laptopButton = screen.getByText("Laptop");
      const laptopLi = laptopButton.closest("li");

      // Show dropdown
      fireEvent.mouseEnter(laptopLi);
      expect(screen.getByText("Gaming Laptop")).toBeInTheDocument();

      // Hide dropdown
      fireEvent.mouseLeave(laptopLi);
      expect(screen.queryByText("Gaming Laptop")).not.toBeInTheDocument();
    });

    it("shows correct children for Desktop category", () => {
      render(<CategoryNav />);

      const desktopButton = screen.getByText("Desktop");
      const desktopLi = desktopButton.closest("li");

      fireEvent.mouseEnter(desktopLi);

      expect(screen.getByText("Gaming PC")).toBeInTheDocument();
      expect(screen.getByText("All-in-One")).toBeInTheDocument();
    });

    it("shows correct children for Accessories category", () => {
      render(<CategoryNav />);

      const accessoriesButton = screen.getByText("Accessories");
      const accessoriesLi = accessoriesButton.closest("li");

      fireEvent.mouseEnter(accessoriesLi);

      // Accessories has ["Mouse & Keyboard", "Headphones", "Mouse & Keyboard", "Headphones"]
      const mouseKbEntries = screen.getAllByText("Mouse & Keyboard");
      expect(mouseKbEntries.length).toBe(2);
      const headphonesEntries = screen.getAllByText("Headphones");
      expect(headphonesEntries.length).toBe(2);
    });

    it("only shows one dropdown at a time", () => {
      render(<CategoryNav />);

      // Open Laptop dropdown
      const laptopLi = screen.getByText("Laptop").closest("li");
      fireEvent.mouseEnter(laptopLi);
      expect(screen.getByText("Gaming Laptop")).toBeInTheDocument();

      // Move to Desktop
      fireEvent.mouseLeave(laptopLi);
      const desktopLi = screen.getByText("Desktop").closest("li");
      fireEvent.mouseEnter(desktopLi);

      // Laptop children should be gone
      expect(screen.queryByText("Gaming Laptop")).not.toBeInTheDocument();
      // Desktop children should be visible
      expect(screen.getByText("Gaming PC")).toBeInTheDocument();
    });

    it("shows Security subcategories on hover", () => {
      render(<CategoryNav />);

      const securityLi = screen.getByText("Security").closest("li");
      fireEvent.mouseEnter(securityLi);

      expect(screen.getByText("CCTV Camera")).toBeInTheDocument();
      expect(screen.getByText("Door Lock")).toBeInTheDocument();
    });
  });
});
