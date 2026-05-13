import { APIRequestContext, expect } from '@playwright/test';

const API_BASE_URL = process.env.API_BASE_URL || 'https://automationexercise.com/api';

/**
 * Helper class for API testing operations.
 * Wraps Playwright's built-in APIRequestContext — no external HTTP library needed.
 */
export class APIHelper {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  /** Execute a GET request and return the response */
  async get(endpoint: string) {
    const response = await this.request.get(`${API_BASE_URL}${endpoint}`);
    return response;
  }

  /**
   * Execute a POST request with URL-encoded form data.
   * Mirrors C# APIHelper.ExecutePost() behaviour.
   */
  async post(endpoint: string, params: Record<string, string>) {
    const response = await this.request.post(`${API_BASE_URL}${endpoint}`, {
      form: params,
    });
    return response;
  }

  /** Assert HTTP status code */
  async assertStatusCode(response: Awaited<ReturnType<typeof this.get>>, expectedCode: number): Promise<void> {
    expect(response.status()).toBe(expectedCode);
  }

  /** Parse JSON body from response */
  async parseJson(response: Awaited<ReturnType<typeof this.get>>): Promise<Record<string, unknown>> {
    return response.json();
  }

  /** Assert JSON body contains a key with an expected value */
  async assertJsonField(
    json: Record<string, unknown>,
    key: string,
    expectedValue?: unknown
  ): Promise<void> {
    expect(json).toHaveProperty(key);
    if (expectedValue !== undefined) {
      expect(json[key]).toBe(expectedValue);
    }
  }
}
