import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render } from "@testing-library/react";

const { fireMock, cannonResetMock, createMock, globalResetMock } = vi.hoisted(
  () => {
    const fireMock = vi.fn();
    const cannonResetMock = vi.fn();
    const createMock = vi.fn(() =>
      Object.assign(fireMock, { reset: cannonResetMock }),
    );
    const globalResetMock = vi.fn();
    return { fireMock, cannonResetMock, createMock, globalResetMock };
  },
);

vi.mock("canvas-confetti", () => ({
  default: Object.assign(
    (opts: unknown) => fireMock(opts),
    {
      reset: () => globalResetMock(),
      create: createMock,
    },
  ),
}));

import ConfettiShow from "./confetti-show";

function setReducedMotion(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }),
  });
}

describe("ConfettiShow", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    fireMock.mockClear();
    cannonResetMock.mockClear();
    globalResetMock.mockClear();
    createMock.mockClear();
    setReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("creates a non-worker cannon (CSP-friendly, no blob workers)", () => {
    render(<ConfettiShow />);
    expect(createMock).toHaveBeenCalledTimes(1);
    const call = createMock.mock.calls[0] as unknown as [
      HTMLCanvasElement,
      Record<string, unknown>,
    ];
    expect(call[0]).toBeInstanceOf(HTMLCanvasElement);
    expect(call[1]).toMatchObject({ useWorker: false, resize: true });
  });

  it("fires a celebration burst on mount", () => {
    render(<ConfettiShow />);
    expect(fireMock).toHaveBeenCalledWith(
      expect.objectContaining({ particleCount: 200 }),
    );
  });

  it("fires recurring side bursts every 2.5s", () => {
    render(<ConfettiShow />);
    fireMock.mockClear();
    vi.advanceTimersByTime(2500);
    expect(fireMock).toHaveBeenCalledTimes(2);
    const origins = fireMock.mock.calls.map((c) => c[0].origin?.x);
    expect(origins).toEqual(expect.arrayContaining([0, 1]));
  });

  it("cleans up interval and resets the cannon on unmount", () => {
    const { unmount } = render(<ConfettiShow />);
    fireMock.mockClear();
    unmount();
    expect(cannonResetMock).toHaveBeenCalled();
    vi.advanceTimersByTime(10_000);
    expect(fireMock).not.toHaveBeenCalled();
  });

  it("respects prefers-reduced-motion (does not fire)", () => {
    setReducedMotion(true);
    render(<ConfettiShow />);
    vi.advanceTimersByTime(10_000);
    expect(fireMock).not.toHaveBeenCalled();
  });
});
