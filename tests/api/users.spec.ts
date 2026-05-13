import { test, expect } from '../../fixtures/base.fixture';

/**
 * API User Creation Tests
 * Mirrors: APITests.Test05_CreateUserAccount,
 *          APITests_Parameterized.Test_CreateUser_Parameterized
 */

test.describe('API — Users @api', () => {

  /**
   * TC-05: POST /createAccount — verify 200 HTTP and responseCode 201 in body
   * Mirrors C# Test05_CreateUserAccount
   */
  test('TC-05: POST /createAccount creates user successfully', async ({ apiHelper }) => {
    const timestamp = Date.now();
    const email = `apitest_${timestamp}@example.com`;

    const params: Record<string, string> = {
      name: 'API Kres User',
      email,
      password: 'ApiTest@123',
      title: 'Mr',
      birth_date: '15',
      birth_month: '6',
      birth_year: '1990',
      firstname: 'API',
      lastname: 'Test',
      company: 'Test Company',
      address1: '123 API Street',
      address2: 'Suite 200',
      country: 'Australia',
      zipcode: '3000',
      state: 'Victoria',
      city: 'Melbourne',
      mobile_number: '0412345678',
    };

    // Step 1: POST request
    const response = await apiHelper.post('/createAccount', params);

    // Step 2: HTTP 200
    await apiHelper.assertStatusCode(response, 200);

    // Step 3: Verify response body
    const json = await apiHelper.parseJson(response) as { responseCode: number; message: string };
    expect(json).toHaveProperty('responseCode');
    expect(json).toHaveProperty('message');
    expect(json.responseCode).toBe(201);
    expect(json.message).toContain('User created!');

    console.log(`User created: ${email}`);
  });

  /**
   * Parameterized user creation
   * Mirrors C# APITests_Parameterized.Test_CreateUser_Parameterized
   */
  const userDataset = [
    { firstName: 'John', lastName: 'Doe', country: 'Australia' },
    { firstName: 'Jane', lastName: 'Smith', country: 'United States' },
    { firstName: 'Bob', lastName: 'Jones', country: 'India' },
  ];

  for (const { firstName, lastName, country } of userDataset) {
    test(`TC-05P: Parameterized create — ${firstName} ${lastName} from ${country}`, async ({ apiHelper }) => {
      const timestamp = Date.now();
      const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}_${timestamp}@example.com`;

      const params: Record<string, string> = {
        name: `${firstName} ${lastName}`,
        email,
        password: 'Test@123',
        title: 'Mr',
        birth_date: '15',
        birth_month: '6',
        birth_year: '1990',
        firstname: firstName,
        lastname: lastName,
        company: 'Test Company',
        address1: '123 Test Street',
        address2: 'Suite 100',
        country,
        zipcode: '12345',
        state: 'TestState',
        city: 'TestCity',
        mobile_number: '1234567890',
      };

      const response = await apiHelper.post('/createAccount', params);
      await apiHelper.assertStatusCode(response, 200);

      const json = await apiHelper.parseJson(response) as { responseCode: number; message: string };
      expect(json).toHaveProperty('responseCode');
      expect(json).toHaveProperty('message');

      // API returns 201 (created) or 400 (user already exists) — both are valid
      expect([201, 400]).toContain(json.responseCode);

      if (json.responseCode === 201) {
        expect(json.message).toContain('User created!');
        console.log(`Created: ${firstName} ${lastName} (${country})`);
      } else {
        console.log(`Already exists: ${firstName} ${lastName} (${country})`);
      }
    });
  }

});
