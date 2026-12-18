/**
 * @jest-environment node
 */

import { NextRequest } from "next/server";

import { createMockResponse } from "@/app/utils/testing/mockFetch";

import { GET } from "./route";

describe("GET /api/animals", () => {
  const mockFetch = jest.fn();

  global.fetch = mockFetch;

  beforeAll(() => {
    process.env.BACKEND_URL = "http://localhost:4000";
  });

  beforeEach(() => {
    mockFetch.mockReset();
  });

  it("should forward query parameters to the backend", async () => {
    mockFetch.mockResolvedValue(createMockResponse({ animals: [], meta: {} }));

    const request = new NextRequest(
      "http://localhost:3000/api/animals?page=2&limit=10",
    );

    await GET(request);

    expect(mockFetch).toHaveBeenCalledWith(
      "http://localhost:4000/animals?page=2&limit=10",
    );
  });

  it("should return backend data with the correct status", async () => {
    const mockData = {
      animals: [],
      meta: { total: 0, page: 1, limit: 10, totalPages: 0 },
    };

    mockFetch.mockResolvedValue(createMockResponse(mockData, true, 200));

    const request = new NextRequest("http://localhost:3000/api/animals");

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toEqual(mockData);
  });

  it("should forward backend error status", async () => {
    mockFetch.mockResolvedValue(
      createMockResponse({ message: "Animal not found" }, false, 404),
    );

    const request = new NextRequest("http://localhost:3000/api/animals");

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(404);
    expect(data).toEqual({ message: "Animal not found" });
  });

  it("should return 500 when backend request fails", async () => {
    mockFetch.mockRejectedValue(new Error("Network error"));

    const request = new NextRequest("http://localhost:3000/api/animals");

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data).toEqual({
      message: "Erreur lors de la communication avec le serveur",
    });
  });

  it("should return 500 when backend response cannot be parsed", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockRejectedValue(new Error("Invalid JSON")),
    });

    const request = new NextRequest("http://localhost:3000/api/animals");

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data).toEqual({
      message: "Erreur lors de la communication avec le serveur",
    });
  });
});
