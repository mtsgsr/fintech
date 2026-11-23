import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PreferencesProvider } from "../../context/PreferencesContext";
import Settings from "../Settings";

describe("Settings page", () => {
  it("switches theme, language, and currency, persists to localStorage, and resets defaults", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        base: "USD",
        quote: "BRL",
        date: "2026-11-22",
        rate: 5.82,
      }),
    } as Response);

    const user = userEvent.setup();
    render(
      <PreferencesProvider>
        <Settings />
      </PreferencesProvider>
    );

    await waitFor(() =>
      expect(screen.getByText("1 USD = R$ 5.8200")).toBeInTheDocument()
    );

    await user.click(screen.getByRole("button", { name: "Light Mode" }));
    expect(document.documentElement.dataset.theme).toBe("light");

    await user.click(screen.getByRole("button", { name: "Português (BR)" }));
    expect(document.documentElement.lang).toBe("pt-BR");
    expect(screen.getByText("Aparência")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /BRL \(R\$\)/i }));

    const saved = JSON.parse(
      window.localStorage.getItem("fintech.preferences.v1") ?? "{}"
    );
    expect(saved.theme).toBe("light");
    expect(saved.language).toBe("pt-BR");
    expect(saved.currency).toBe("BRL");

    await user.click(
      screen.getByRole("button", { name: "Restaurar Padrões" })
    );
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByText("Appearance")).toBeInTheDocument();
  });
});
