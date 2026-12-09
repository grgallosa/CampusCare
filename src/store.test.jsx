import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppProvider, useApp } from "@/store";

function Probe() {
  const { tickets, role, createTicket } = useApp();
  return (
    <div>
      <span data-testid="role">{role}</span>
      <span data-testid="count">{tickets.length}</span>
      <button
        type="button"
        onClick={() => createTicket({ subject: "Test ticket", imp: 2, urg: 0, cat: "Printing", loc: "Online" })}
      >
        Create ticket
      </button>
    </div>
  );
}

describe("store", () => {
  it("starts as a student with the seeded tickets", () => {
    render(
      <AppProvider>
        <Probe />
      </AppProvider>,
    );
    expect(screen.getByTestId("role")).toHaveTextContent("s");
    expect(Number(screen.getByTestId("count").textContent)).toBeGreaterThan(0);
  });

  it("adds a ticket when createTicket is called", () => {
    render(
      <AppProvider>
        <Probe />
      </AppProvider>,
    );
    const before = Number(screen.getByTestId("count").textContent);
    fireEvent.click(screen.getByRole("button", { name: /create ticket/i }));
    expect(Number(screen.getByTestId("count").textContent)).toBe(before + 1);
  });
});
