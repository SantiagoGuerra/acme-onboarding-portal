import { validateLogin } from "../lib/validators/login";

describe("validateLogin", () => {
  it("should accept valid email and password", () => {
    const result = validateLogin("user@example.com", "Password123");
    expect(result.valid).toBe(true);
  });

  it("should accept valid email with subdomain", () => {
    const result = validateLogin("user@mail.example.com", "Secure456");
    expect(result.valid).toBe(true);
  });

  it("should reject empty email", () => {
    const result = validateLogin("", "Password123");
    expect(result.valid).toBe(false);
    expect(result.error).toBeDefined();
  });

  it("should reject empty password", () => {
    const result = validateLogin("user@example.com", "");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("Password is required");
  });

  it("should reject invalid email format", () => {
    const result = validateLogin("invalid-email", "Password123");
    expect(result.valid).toBe(false);
    expect(result.error).toBeDefined();
  });

  it("should reject email without @ symbol", () => {
    const result = validateLogin("userexample.com", "Password123");
    expect(result.valid).toBe(false);
  });

  it("should reject email without domain", () => {
    const result = validateLogin("user@", "Password123");
    expect(result.valid).toBe(false);
  });

  it("should accept any non-empty password", () => {
    const result = validateLogin("user@example.com", "short");
    expect(result.valid).toBe(true);
  });
});
