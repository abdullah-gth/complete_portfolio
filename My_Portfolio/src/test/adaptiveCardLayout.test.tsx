import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { getAdaptiveCardWidth } from "@/lib/utils";
import ServicesPricing from "@/components/portfolio/ServicesPricing";

describe("getAdaptiveCardWidth", () => {
  it("adapts card width for 1, 2, 3, and 4+ cards without leaving empty slots", () => {
    expect(getAdaptiveCardWidth(1)).toBe("w-full max-w-md");
    expect(getAdaptiveCardWidth(2)).toBe("w-full md:w-[calc((100%-1.5rem)/2)] lg:max-w-md");
    expect(getAdaptiveCardWidth(3)).toBe("w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]");
    expect(getAdaptiveCardWidth(4)).toBe("w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]");
    expect(getAdaptiveCardWidth(5)).toBe("w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]");
  });

  it("supports maxCols=3 and gap=7 for Portfolio", () => {
    expect(getAdaptiveCardWidth(2, { maxCols: 3, gap: "7" })).toBe(
      "w-full md:w-[calc((100%-1.75rem)/2)] lg:max-w-lg"
    );
    expect(getAdaptiveCardWidth(3, { maxCols: 3, gap: "7" })).toBe(
      "w-full md:w-[calc((100%-1.75rem)/2)] lg:w-[calc((100%-3.5rem)/3)]"
    );
  });
});

describe("ServicesPricing adaptive layout", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("adjusts 3 remaining pricing cards to fill 3 columns cleanly", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      json: async () => ({
        success: true,
        data: {
          title: "Premium Web",
          title_highlight: "Packages",
          packages: [
            { id: 1, title: "Landing Page", price: "Rs 25,000+", description: "Desc 1", feature_list: ["F1"] },
            { id: 2, title: "Small Business", price: "Rs 45,000+", description: "Desc 2", feature_list: ["F2"], highlighted: true },
            { id: 3, title: "E-Commerce", price: "Rs 80,000+", description: "Desc 3", feature_list: ["F3"] },
          ],
        },
      }),
    } as Response);

    const { container } = render(<ServicesPricing />);

    await waitFor(() => {
      expect(screen.getByText("Landing Page")).toBeInTheDocument();
    });

    const flexWrapper = container.querySelector(".flex.flex-wrap.justify-center.gap-6");
    expect(flexWrapper).not.toBeNull();

    const cards = flexWrapper!.children;
    expect(cards).toHaveLength(3);
    for (const card of Array.from(cards)) {
      expect(card.className).toContain("lg:w-[calc((100%-3rem)/3)]");
    }
  });
});
