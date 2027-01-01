// @vitest-environment node

import "dotenv/config";
import { Writable } from "node:stream";
import type { NextFunction, Request, Response } from "express";
import pino from "pino";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { app } from "./app.js";
import { getDb, resetDb } from "./db/client.js";
import { seedDatabase } from "./db/seed.js";
import { requestIdMiddleware } from "./middleware/requestId.js";
import { metricsService } from "./services/metrics.service.js";

describe("Observability", () => {
  beforeEach(() => {
    resetDb();
    seedDatabase();
  });

  afterAll(() => {
    getDb().close();
  });

  it("generates x-request-id when missing and preserves it when provided", () => {
    const reqWithoutId = { headers: {} } as Request;
    const headersA: Record<string, string> = {};
    const resA = {
      setHeader(name: string, value: string) {
        headersA[name.toLowerCase()] = value;
      },
    } as unknown as Response;

    let nextCalled = false;
    requestIdMiddleware(reqWithoutId, resA, (() => {
      nextCalled = true;
    }) as NextFunction);

    expect(nextCalled).toBe(true);
    expect(headersA["x-request-id"]).toBeTruthy();
    expect((reqWithoutId as Request & { requestId?: string }).requestId).toBe(
      headersA["x-request-id"],
    );

    const reqWithId = { headers: { "x-request-id": "req-custom-123" } } as unknown as Request;
    const headersB: Record<string, string> = {};
    const resB = {
      setHeader(name: string, value: string) {
        headersB[name.toLowerCase()] = value;
      },
    } as unknown as Response;

    requestIdMiddleware(reqWithId, resB, (() => undefined) as NextFunction);

    expect(headersB["x-request-id"]).toBe("req-custom-123");
    expect((reqWithId as Request & { requestId?: string }).requestId).toBe("req-custom-123");
  });

  it("returns 200 on /api/ready when database is healthy", async () => {
    const server = app.listen(0);
    try {
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      const response = await fetch(`http://127.0.0.1:${port}/api/ready`);
      const body = (await response.json()) as { status: string };

      expect(response.status).toBe(200);
      expect(body).toEqual({ status: "ready" });
      expect(response.headers.get("x-request-id")).toBeTruthy();
    } finally {
      await new Promise<void>((resolve) => server.close(() => resolve()));
    }
  });

  it("redacts authorization and cookie headers in pino logs", () => {
    const chunks: string[] = [];
    const stream = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(chunk.toString());
        callback();
      },
    });

    const testLogger = pino(
      {
        redact: ["req.headers.authorization", "req.headers.cookie"],
      },
      stream,
    );

    testLogger.info(
      {
        req: {
          headers: {
            authorization: "Bearer super-secret-token",
            cookie: "session=secret-cookie",
            "x-request-id": "req-123",
          },
        },
      },
      "incoming request",
    );

    const output = chunks.join("");
    expect(output).not.toContain("super-secret-token");
    expect(output).not.toContain("secret-cookie");
    expect(output).toContain("[Redacted]");
    expect(output).toContain("req-123");
  });

  it("exposes Prometheus metrics on /metrics", async () => {
    const server = app.listen(0);
    try {
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      const response = await fetch(`http://127.0.0.1:${port}/metrics`);
      const text = await response.text();

      expect(response.status).toBe(200);
      expect(response.headers.get("content-type")).toContain("text/plain");
      expect(text).toContain("# TYPE active_emergencies gauge");
      expect(text).toContain("active_emergencies ");
      expect(text).toContain("# TYPE available_ambulances gauge");
      expect(text).toContain("available_ambulances ");
      expect(text).toBe(metricsService.getPrometheusMetrics());
    } finally {
      await new Promise<void>((resolve) => server.close(() => resolve()));
    }
  });
});
