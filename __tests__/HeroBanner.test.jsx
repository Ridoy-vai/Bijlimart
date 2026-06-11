import "@testing-library/jest-dom";
import React from "react";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HeroBanner from "@/omponents/Herobaner";

// Mock next/image
jest.mock("next/image", () => {
  const MockImage = ({ src, alt, ...props }) =>
    React.createElement("img", { src, alt, ...props });
  MockImage.displayName = "MockImage";
  return { __esModule: true, default: MockImage };
});

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

describe("HeroBanner", () => {
  describe("renders correctly", () => {
    it("renders the first slide content", () => {
      render(<HeroBanner />);
      expect(screen.getByText("Rockerz")).toBeInTheDocument();
      expect(screen.getByText("650 PRO")).toBeInTheDocument();
      expect(screen.getByText("Every Beat Matters!")).toBeInTheDocument();
    });

    it("renders SHOP NOW button on first slide", () => {
      render(<HeroBanner />);
      expect(screen.getByText("SHOP NOW")).toBeInTheDocument();
    });

    it("renders right-side ad cards", () => {
      render(<HeroBanner />);
      expect(screen.getByText("Air Pod Max")).toBeInTheDocument();
      expect(screen.getByText("More Than")).toBeInTheDocument();
    });

    it("renders navigation dots matching slides count", () => {
      render(<HeroBanner />);
      // 3 slides = 3 dot buttons (one for each slide)
      const dotButtons = screen.getAllByRole("button").filter((btn) => {
        return btn.className.includes("rounded-full") && btn.className.includes("h-2");
      });
      expect(dotButtons.length).toBe(3);
    });

    it("renders ad buttons (ORDER NOW, BUY NOW)", () => {
      render(<HeroBanner />);
      expect(screen.getByText("ORDER NOW")).toBeInTheDocument();
      expect(screen.getByText("BUY NOW")).toBeInTheDocument();
    });
  });

  describe("auto-advance behavior", () => {
    it("advances to second slide after timer interval", () => {
      render(<HeroBanner />);

      // Initially first slide
      expect(screen.getByText("Rockerz")).toBeInTheDocument();

      // Advance timer by 4000ms
      act(() => {
        jest.advanceTimersByTime(4000);
      });

      // Second slide content
      expect(screen.getByText("boAt")).toBeInTheDocument();
      expect(screen.getByText("Nirvana Ion")).toBeInTheDocument();
    });

    it("advances to third slide after two intervals", () => {
      render(<HeroBanner />);

      act(() => {
        jest.advanceTimersByTime(8000);
      });

      expect(screen.getByText("Sony")).toBeInTheDocument();
      expect(screen.getByText("WH-1000XM5")).toBeInTheDocument();
    });

    it("loops back to first slide after all slides", () => {
      render(<HeroBanner />);

      // 3 slides × 4000ms = 12000ms to loop
      act(() => {
        jest.advanceTimersByTime(12000);
      });

      expect(screen.getByText("Rockerz")).toBeInTheDocument();
    });
  });

  describe("manual navigation", () => {
    it("navigates to a specific slide when dot is clicked", async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(<HeroBanner />);

      // Find dot buttons (h-2 rounded-full buttons)
      const dotButtons = screen.getAllByRole("button").filter((btn) => {
        return btn.className.includes("rounded-full") && btn.className.includes("h-2");
      });

      // Click the third dot (index 2)
      await user.click(dotButtons[2]);

      expect(screen.getByText("Sony")).toBeInTheDocument();
      expect(screen.getByText("WH-1000XM5")).toBeInTheDocument();
    });

    it("highlights the active dot", () => {
      render(<HeroBanner />);

      const dotButtons = screen.getAllByRole("button").filter((btn) => {
        return btn.className.includes("rounded-full") && btn.className.includes("h-2");
      });

      // First dot should be active (wider)
      expect(dotButtons[0].className).toContain("w-6");
      expect(dotButtons[1].className).toContain("w-2");
      expect(dotButtons[2].className).toContain("w-2");
    });
  });

  describe("cleanup", () => {
    it("clears interval on unmount", () => {
      const clearIntervalSpy = jest.spyOn(global, "clearInterval");
      const { unmount } = render(<HeroBanner />);

      unmount();

      expect(clearIntervalSpy).toHaveBeenCalled();
      clearIntervalSpy.mockRestore();
    });
  });
});
