import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll } from "vitest";
import { server } from "./server";

// A request without a handler fails the test instead of reaching the network
beforeAll(() => {
  server.listen({ onUnhandledFrame: "error" });
});

// Vitest globals are off, so Testing Library can't register its auto cleanup
afterEach(() => {
  cleanup();
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});
