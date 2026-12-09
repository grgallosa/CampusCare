import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Metrics } from "@/components/Metrics";

describe("Metrics", () => {
  it("renders each label, value and hint", () => {
    render(
      <Metrics
        items={[
          ["Open", 3, "tickets"],
          ["Breached", 1],
        ]}
      />,
    );
    expect(screen.getByText("Open")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("tickets")).toBeInTheDocument();
    expect(screen.getByText("Breached")).toBeInTheDocument();
  });
});
