import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
import Footer from "@/omponents/Footer";

describe("Footer", () => {
  describe("renders brand section", () => {
    it("renders BijliMart brand name", () => {
      render(<Footer />);
      expect(screen.getByText("BijliMart")).toBeInTheDocument();
    });

    it("renders brand description", () => {
      render(<Footer />);
      expect(
        screen.getByText(/premium online destination/i)
      ).toBeInTheDocument();
    });

    it("renders social media icons (4 links)", () => {
      render(<Footer />);
      const socialLinks = screen.getAllByRole("link").filter((link) =>
        link.className.includes("rounded-full")
      );
      expect(socialLinks.length).toBe(4);
    });
  });

  describe("renders About section", () => {
    it("renders About heading", () => {
      render(<Footer />);
      expect(screen.getByText("About")).toBeInTheDocument();
    });

    it("renders About links", () => {
      render(<Footer />);
      expect(screen.getByText("About Us")).toBeInTheDocument();
      expect(screen.getByText("Privacy Policy")).toBeInTheDocument();
      expect(screen.getByText("Refund Policy")).toBeInTheDocument();
    });
  });

  describe("renders Support section", () => {
    it("renders Support heading", () => {
      render(<Footer />);
      expect(screen.getByText("Support")).toBeInTheDocument();
    });

    it("renders Support links", () => {
      render(<Footer />);
      expect(screen.getByText("WhatsApp")).toBeInTheDocument();
      expect(screen.getByText("Facebook")).toBeInTheDocument();
      expect(screen.getByText("YouTube")).toBeInTheDocument();
    });
  });

  describe("renders Navigation section", () => {
    it("renders Navigation heading", () => {
      render(<Footer />);
      expect(screen.getByText("Navigation")).toBeInTheDocument();
    });

    it("renders Navigation links", () => {
      render(<Footer />);
      expect(screen.getByText("Shop")).toBeInTheDocument();
      expect(screen.getByText("Track Order")).toBeInTheDocument();
      // There are two "Deals & Offers" links
      const dealsLinks = screen.getAllByText("Deals & Offers");
      expect(dealsLinks.length).toBe(2);
    });
  });

  describe("renders bottom section", () => {
    it("renders copyright text", () => {
      render(<Footer />);
      expect(screen.getByText("© 2026 BijliMart")).toBeInTheDocument();
    });

    it("renders designer credit", () => {
      render(<Footer />);
      expect(screen.getByText("Design by borbila")).toBeInTheDocument();
    });
  });

  describe("Contact Us link appears in both About and Support", () => {
    it("renders Contact Us link twice (About and Support)", () => {
      render(<Footer />);
      const contactLinks = screen.getAllByText("Contact Us");
      expect(contactLinks.length).toBe(2);
    });
  });
});
