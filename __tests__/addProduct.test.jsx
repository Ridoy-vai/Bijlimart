import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductAddForm from "@/app/addProduct/page";

// Mock fetch globally
global.fetch = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
  global.fetch.mockResolvedValue({
    ok: true,
    json: async () => ({ _id: "new-product-id" }),
  });
});

describe("ProductAddForm", () => {
  describe("renders correctly", () => {
    it("renders the page title", () => {
      render(<ProductAddForm />);
      expect(screen.getByText("Add new product")).toBeInTheDocument();
    });

    it("renders required form fields", () => {
      render(<ProductAddForm />);
      expect(screen.getByPlaceholderText(/samsung galaxy/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText("auto-generated")).toBeInTheDocument();
    });

    it("renders Add Product and Reset buttons", () => {
      render(<ProductAddForm />);
      expect(screen.getByRole("button", { name: /add product/i })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /reset/i })).toBeInTheDocument();
    });

    it("renders section headers", () => {
      render(<ProductAddForm />);
      expect(screen.getByText("Basic info")).toBeInTheDocument();
      expect(screen.getByText("Pricing")).toBeInTheDocument();
      expect(screen.getByText("Inventory & barcode")).toBeInTheDocument();
      expect(screen.getByText("Variants")).toBeInTheDocument();
    });
  });

  describe("slugify behavior", () => {
    it("auto-generates slug from title", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const titleInput = screen.getByPlaceholderText(/samsung galaxy/i);
      await user.type(titleInput, "Samsung Galaxy S24 Ultra");

      const slugInput = screen.getByPlaceholderText("auto-generated");
      expect(slugInput.value).toBe("samsung-galaxy-s24-ultra");
    });

    it("handles special characters in slug generation", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const titleInput = screen.getByPlaceholderText(/samsung galaxy/i);
      await user.type(titleInput, "Test & Product! #123");

      const slugInput = screen.getByPlaceholderText("auto-generated");
      expect(slugInput.value).toBe("test-product-123");
    });

    it("allows manual slug editing", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const slugInput = screen.getByPlaceholderText("auto-generated");
      await user.clear(slugInput);
      await user.type(slugInput, "custom-slug");

      expect(slugInput.value).toBe("custom-slug");
    });
  });

  describe("form validation", () => {
    it("shows error when submitting with empty required fields", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const submitBtn = screen.getByRole("button", { name: /add product/i });
      await user.click(submitBtn);

      const requiredErrors = screen.getAllByText("Required");
      expect(requiredErrors.length).toBeGreaterThan(0);
    });

    it("shows toast error message on failed validation", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const submitBtn = screen.getByRole("button", { name: /add product/i });
      await user.click(submitBtn);

      expect(screen.getByText(/please fill in required fields/i)).toBeInTheDocument();
    });

    it("validates all required fields (title, category, sku, price, stock)", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const submitBtn = screen.getByRole("button", { name: /add product/i });
      await user.click(submitBtn);

      // 5 required fields: title, category, sku, price, stock
      const requiredErrors = screen.getAllByText("Required");
      expect(requiredErrors.length).toBe(5);
    });
  });

  describe("discount percent calculation", () => {
    it("displays discount when sale price is less than price", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const priceInput = screen.getByPlaceholderText("149999");
      const salePriceInput = screen.getByPlaceholderText("139999");

      await user.type(priceInput, "100");
      await user.type(salePriceInput, "80");

      // Discount should be 20.00%
      expect(screen.getByDisplayValue("20.00%")).toBeInTheDocument();
    });

    it("shows SAVE badge when discount is active", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      await user.type(screen.getByPlaceholderText("149999"), "200");
      await user.type(screen.getByPlaceholderText("139999"), "150");

      expect(screen.getByText("SAVE")).toBeInTheDocument();
    });

    it("does not display discount when sale price >= price", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      await user.type(screen.getByPlaceholderText("149999"), "100");
      await user.type(screen.getByPlaceholderText("139999"), "100");

      expect(screen.queryByText("SAVE")).not.toBeInTheDocument();
    });

    it("does not display discount when no sale price is entered", () => {
      render(<ProductAddForm />);
      expect(screen.queryByText("SAVE")).not.toBeInTheDocument();
    });
  });

  describe("tag management", () => {
    it("adds a tag when Enter is pressed", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const tagInput = screen.getByPlaceholderText(/type and press enter/i);
      await user.type(tagInput, "smartphone{Enter}");

      expect(screen.getByText("smartphone")).toBeInTheDocument();
    });

    it("does not add duplicate tags", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const tagInput = screen.getByPlaceholderText(/type and press enter/i);
      await user.type(tagInput, "phone{Enter}");
      await user.type(tagInput, "phone{Enter}");

      const tagElements = screen.getAllByText("phone");
      expect(tagElements.length).toBe(1);
    });

    it("removes a tag when X button is clicked", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const tagInput = screen.getByPlaceholderText(/type and press enter/i);
      await user.type(tagInput, "removeme{Enter}");

      expect(screen.getByText("removeme")).toBeInTheDocument();

      const removeBtn = screen.getByText("removeme").closest("span").querySelector("button");
      await user.click(removeBtn);

      expect(screen.queryByText("removeme")).not.toBeInTheDocument();
    });

    it("removes last tag on Backspace when input is empty", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const tagInput = screen.getByPlaceholderText(/type and press enter/i);
      await user.type(tagInput, "first{Enter}");
      await user.type(tagInput, "second{Enter}");

      expect(screen.getByText("first")).toBeInTheDocument();
      expect(screen.getByText("second")).toBeInTheDocument();

      // Backspace with empty input removes last tag
      await user.type(tagInput, "{Backspace}");

      expect(screen.getByText("first")).toBeInTheDocument();
      expect(screen.queryByText("second")).not.toBeInTheDocument();
    });

    it("clears tag input after adding a tag", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const tagInput = screen.getByPlaceholderText(/type and press enter/i);
      await user.type(tagInput, "mytag{Enter}");

      expect(tagInput.value).toBe("");
    });
  });

  describe("variant management", () => {
    it("starts with one variant row (Color name input)", () => {
      render(<ProductAddForm />);
      const colorInputs = screen.getAllByPlaceholderText("Color name");
      expect(colorInputs.length).toBe(1);
    });

    it("adds a new variant when + Add variant is clicked", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const addBtn = screen.getByRole("button", { name: /add variant/i });
      await user.click(addBtn);

      const colorInputs = screen.getAllByPlaceholderText("Color name");
      expect(colorInputs.length).toBe(2);
    });

    it("removes a variant when remove button (✕) is clicked", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const addBtn = screen.getByRole("button", { name: /add variant/i });
      await user.click(addBtn);

      let colorInputs = screen.getAllByPlaceholderText("Color name");
      expect(colorInputs.length).toBe(2);

      // Click the remove button (✕) for second variant
      const removeBtns = screen.getAllByRole("button").filter(
        (btn) => btn.textContent === "✕"
      );
      await user.click(removeBtns[removeBtns.length - 1]);

      colorInputs = screen.getAllByPlaceholderText("Color name");
      expect(colorInputs.length).toBe(1);
    });

    it("updates variant color name", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const colorInput = screen.getByPlaceholderText("Color name");
      await user.type(colorInput, "Midnight Black");

      expect(colorInput.value).toBe("Midnight Black");
    });

    it("updates variant storage field", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const storageInput = screen.getByPlaceholderText("512GB / 45mm");
      await user.type(storageInput, "256GB");

      expect(storageInput.value).toBe("256GB");
    });
  });

  describe("form submission", () => {
    it("calls API on valid submission", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      // Fill required fields
      await user.type(screen.getByPlaceholderText(/samsung galaxy/i), "Test Product");

      // Select category
      const categorySelects = screen.getAllByRole("combobox");
      await user.selectOptions(categorySelects[0], "Smartphones");

      // Fill SKU
      await user.type(screen.getByPlaceholderText("SAM-S24U-512-BLK"), "TEST-SKU-001");

      // Fill price
      await user.type(screen.getByPlaceholderText("149999"), "999");

      // Fill stock
      await user.type(screen.getByPlaceholderText("50"), "10");

      // Submit
      const submitBtn = screen.getByRole("button", { name: /add product/i });
      await user.click(submitBtn);

      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith(
          expect.stringContaining("/products"),
          expect.objectContaining({
            method: "POST",
            headers: { "Content-Type": "application/json" },
          })
        );
      });
    });

    it("shows success toast after successful submission", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      await user.type(screen.getByPlaceholderText(/samsung galaxy/i), "Test Product");
      const categorySelects = screen.getAllByRole("combobox");
      await user.selectOptions(categorySelects[0], "Smartphones");
      await user.type(screen.getByPlaceholderText("SAM-S24U-512-BLK"), "TEST-SKU-001");
      await user.type(screen.getByPlaceholderText("149999"), "999");
      await user.type(screen.getByPlaceholderText("50"), "10");

      const submitBtn = screen.getByRole("button", { name: /add product/i });
      await user.click(submitBtn);

      await waitFor(() => {
        expect(screen.getByText(/product added successfully/i)).toBeInTheDocument();
      });
    });

    it("shows error toast on API failure", async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        json: async () => ({ error: "Server error" }),
      });

      const user = userEvent.setup();
      render(<ProductAddForm />);

      await user.type(screen.getByPlaceholderText(/samsung galaxy/i), "Test Product");
      const categorySelects = screen.getAllByRole("combobox");
      await user.selectOptions(categorySelects[0], "Smartphones");
      await user.type(screen.getByPlaceholderText("SAM-S24U-512-BLK"), "TEST-SKU-001");
      await user.type(screen.getByPlaceholderText("149999"), "999");
      await user.type(screen.getByPlaceholderText("50"), "10");

      const submitBtn = screen.getByRole("button", { name: /add product/i });
      await user.click(submitBtn);

      await waitFor(() => {
        expect(screen.getByText(/server error/i)).toBeInTheDocument();
      });
    });

    it("resets form after successful submission", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const titleInput = screen.getByPlaceholderText(/samsung galaxy/i);
      await user.type(titleInput, "Test Product");
      const categorySelects = screen.getAllByRole("combobox");
      await user.selectOptions(categorySelects[0], "Smartphones");
      await user.type(screen.getByPlaceholderText("SAM-S24U-512-BLK"), "TEST-SKU-001");
      await user.type(screen.getByPlaceholderText("149999"), "999");
      await user.type(screen.getByPlaceholderText("50"), "10");

      const submitBtn = screen.getByRole("button", { name: /add product/i });
      await user.click(submitBtn);

      await waitFor(() => {
        expect(titleInput.value).toBe("");
      });
    });
  });

  describe("form reset", () => {
    it("clears all fields when Reset is clicked", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const titleInput = screen.getByPlaceholderText(/samsung galaxy/i);
      await user.type(titleInput, "Some Product");
      expect(titleInput.value).toBe("Some Product");

      const resetBtn = screen.getByRole("button", { name: /reset/i });
      await user.click(resetBtn);

      expect(titleInput.value).toBe("");
    });

    it("clears tags on reset", async () => {
      const user = userEvent.setup();
      render(<ProductAddForm />);

      const tagInput = screen.getByPlaceholderText(/type and press enter/i);
      await user.type(tagInput, "testtag{Enter}");
      expect(screen.getByText("testtag")).toBeInTheDocument();

      const resetBtn = screen.getByRole("button", { name: /reset/i });
      await user.click(resetBtn);

      expect(screen.queryByText("testtag")).not.toBeInTheDocument();
    });
  });
});
