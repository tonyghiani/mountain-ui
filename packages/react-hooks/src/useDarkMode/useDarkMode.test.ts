import { act, renderHook } from "@testing-library/react";
import { vi } from "vitest";

import useDarkMode from "./useDarkMode";

describe("useDarkMode hook", () => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  afterEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("should apply the passed class to the document body when dark mode is enabled", () => {
    const { result } = renderHook(() => useDarkMode({ darkModeClassName: "dark-mode" }));
    const [, setDarkMode] = result.current;

    act(() => {
      setDarkMode(true);
    });

    expect(window.document.body.classList.contains("dark-mode")).toBe(true);

    act(() => {
      setDarkMode(false);
    });

    expect(window.document.body.classList.contains("dark-mode")).toBe(false);
  });
});
