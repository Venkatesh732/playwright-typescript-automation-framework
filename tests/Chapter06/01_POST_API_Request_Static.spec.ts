// Import Playwright module
import {test, expect} from '@playwright/test';

import postAPIRequest from '../../test-data/api_requests/POST_API_Request.json';

test.use(
    {
        baseURL: process.env.BASE_API_URL,
    }
)

//write a test
test("Create POST API Request using static file in playwright & typescript", async({request})=>{

     // Send POST API request
    const postAPIResponse = await request.post(`/booking`,{data:postAPIRequest});

    // Convert response to JSON
    const jsonPOSTAPIResponse = await postAPIResponse.json();

    // Print API response
    console.log('POST API Response:' +JSON.stringify(jsonPOSTAPIResponse,null,2));

    // Validate response status
    expect(postAPIResponse.status()).toBe(200);
   
    //validate status text
    expect(postAPIResponse.statusText()).toBe('OK');

    //validate response header
    expect(postAPIResponse.headers()['content-type']).toContain('application/json');

    //validate property/key names
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('firstname');
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('lastname');

    expect(jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkin');
    expect(jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkout');

    //validate API Response body
    expect(jsonPOSTAPIResponse.bookingid).toBeGreaterThan(0);
    expect(jsonPOSTAPIResponse.booking.firstname).toBe('Venkatesh');
    expect(jsonPOSTAPIResponse.booking.lastname).toBe('Tupakula');

    expect(jsonPOSTAPIResponse.booking.bookingdates.checkin).toBe('2018-12-13');
    expect(jsonPOSTAPIResponse.booking.bookingdates.checkout).toBe('2022-08-04');

    expect(jsonPOSTAPIResponse.booking.additionalneeds).toBe('Breakfast');

});