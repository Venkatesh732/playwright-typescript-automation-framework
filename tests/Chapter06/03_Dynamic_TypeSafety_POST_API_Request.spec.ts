// Import Playwright module
import {test, expect} from '@playwright/test';

import { getPOSTAPIRequestBody } from '../../src/utils/APIHelper';

import {faker} from '@faker-js/faker';

test.use(
    {
        baseURL: process.env.BASE_API_URL,
    }
)


//write a test
test("Create POST API Request using Dynamic api request runtime in playwright & typescript", async({request})=>{

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalPrice = faker.number.int({min:1000, max:10000});

    const postAPIRequest = await getPOSTAPIRequestBody(firstName, lastName, totalPrice, true, "Breakfast", "2027-01-02", "2027-01-05");

     // create POST API request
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
    expect(jsonPOSTAPIResponse.booking.firstname).toBe(firstName);
    expect(jsonPOSTAPIResponse.booking.lastname).toBe(lastName);

    expect(jsonPOSTAPIResponse.booking.bookingdates.checkin).toBe('2027-01-02');
    expect(jsonPOSTAPIResponse.booking.bookingdates.checkout).toBe('2027-01-05');

    expect(jsonPOSTAPIResponse.booking.additionalneeds).toBe('Breakfast');

});