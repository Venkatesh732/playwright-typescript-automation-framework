# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter06\01_POST_API_Request_Static.spec.ts >> Create POST API Request using static file in playwright & typescript
- Location: tests\Chapter06\01_POST_API_Request_Static.spec.ts:13:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Breakfast"
Received: undefined
```

# Test source

```ts
  1  | // Import Playwright module
  2  | import {test, expect} from '@playwright/test';
  3  | 
  4  | import postAPIRequest from '../../test-data/api_requests/POST_API_Request.json';
  5  | 
  6  | test.use(
  7  |     {
  8  |         baseURL: process.env.BASE_API_URL,
  9  |     }
  10 | )
  11 | 
  12 | //write a test
  13 | test("Create POST API Request using static file in playwright & typescript", async({request})=>{
  14 | 
  15 |      // Send POST API request
  16 |     const postAPIResponse = await request.post(`/booking`,{data:postAPIRequest});
  17 | 
  18 |     // Convert response to JSON
  19 |     const jsonPOSTAPIResponse = await postAPIResponse.json();
  20 | 
  21 |     // Print API response
  22 |     console.log('POST API Response:' +JSON.stringify(jsonPOSTAPIResponse,null,2));
  23 | 
  24 |     // Validate response status
  25 |     expect(postAPIResponse.status()).toBe(200);
  26 |    
  27 |     //validate status text
  28 |     expect(postAPIResponse.statusText()).toBe('OK');
  29 | 
  30 |     //validate response header
  31 |     expect(postAPIResponse.headers()['content-type']).toContain('application/json');
  32 | 
  33 |     //validate property/key names
  34 |     expect(jsonPOSTAPIResponse.booking).toHaveProperty('firstname');
  35 |     expect(jsonPOSTAPIResponse.booking).toHaveProperty('lastname');
  36 | 
  37 |     expect(jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkin');
  38 |     expect(jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkout');
  39 | 
  40 |     //validate API Response body
  41 |     expect(jsonPOSTAPIResponse.bookingid).toBeGreaterThan(0);
  42 |     expect(jsonPOSTAPIResponse.booking.firstname).toBe('Venkatesh');
  43 |     expect(jsonPOSTAPIResponse.booking.lastname).toBe('Tupakula');
  44 | 
  45 |     expect(jsonPOSTAPIResponse.booking.bookingdates.checkin).toBe('2018-12-13');
  46 |     expect(jsonPOSTAPIResponse.booking.bookingdates.checkout).toBe('2022-08-04');
  47 | 
> 48 |     expect(jsonPOSTAPIResponse.additionalneeds).toBe('Breakfast');
     |                                                 ^ Error: expect(received).toBe(expected) // Object.is equality
  49 | 
  50 | });
```