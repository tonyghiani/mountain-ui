import { cleanup, fireEvent, renderHook } from "@testing-library/react";
import { vi } from "vitest";

import useKeyDown from "./useKeyDown";

describe("useKeyDown hook", () => {
  afterEach(cleanup);

  it("should call addEventListener on mount", () => {
    const handler = vi.fn();

    renderHook(() => useKeyDown("Enter", handler));

    fireEvent.keyDown(window.document, { key: "Enter", code: "Enter", charCode: 13 });

    expect(handler).toHaveBeenCalledTimes(1);
  });
});
