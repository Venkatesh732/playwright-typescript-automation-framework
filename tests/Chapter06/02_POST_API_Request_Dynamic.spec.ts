// Import Playwright module
import {test, expect} from '@playwright/test';

import { formatAPIRequest } from '../../src/utils/APIHelper';

import path from 'path';
import fs from 'fs';

import {faker} from '@faker-js/faker';

test.use(
    {
        baseURL: process.env.BASE_API_URL,
    }
)

//write a test
test("Create POST API Request using Dynamic api request in playwright & typescript", async({request})=>{


    //Reading JSON file
    const filePath = path.join(__dirname, '../../test-data/api_requests/Dynamic_POST_API_Request.json');
    const jsonTemplate = fs.readFileSync(filePath, 'utf-8');

    const values =['Venkatesh', 'Tupakula', 1000];

    //Updating POST API request body
    const postAPIRequest = await formatAPIRequest(jsonTemplate, values);


     // create POST API request
    const postAPIResponse = await request.post(`/booking`,{data:JSON.parse(postAPIRequest)});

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

//write a test
test("Create POST API Request using Dynamic api request runtime in playwright & typescript", async({request})=>{


    //Reading JSON file
    const filePath = path.join(__dirname, '../../test-data/api_requests/Dynamic_POST_API_Request.json');
    const jsonTemplate = fs.readFileSync(filePath, 'utf-8');

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalPrice = faker.number.int({min:1000, max:10000});

    const values =[firstName, lastName, totalPrice];

    //Updating POST API request body
    const postAPIRequest = await formatAPIRequest(jsonTemplate, values);


     // create POST API request
    const postAPIResponse = await request.post(`/booking`,{data:JSON.parse(postAPIRequest)});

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

    expect(jsonPOSTAPIResponse.booking.bookingdates.checkin).toBe('2018-12-13');
    expect(jsonPOSTAPIResponse.booking.bookingdates.checkout).toBe('2022-08-04');

    expect(jsonPOSTAPIResponse.booking.additionalneeds).toBe('Breakfast');

});


//My own way code where imported the Dynamic_POST_API_Request.json directly 
// and no need to use APIHelper.ts for this


// // Import Playwright module
// import { test, expect } from '@playwright/test';

// import dynamicRequestBody from '../../test-data/api_requests/Dynamic_POST_API_Request.json';

// test.use({
//     baseURL: process.env.BASE_API_URL,
// });

// // Write a test
// test("Create POST API Request using Dynamic api request in playwright & typescript", async ({ request }) => {

//     // Dynamic values
//     const values = ['Midhun', 'Tupakula', 1000];

//     // Updating POST API request body
//     const postAPIRequest = {
//         ...dynamicRequestBody,    //'...' is Spread operator which is used along with dynamicRequestBody which is a impoerted JSON object 
//         firstname: values[0],     // '...dynamicRequestBody' is used to copy the JSON object properties to postAPIRequest 
//         lastname: values[1],
//         totalprice: values[2]
//     };

//     // Create POST API request
//     const postAPIResponse = await request.post('/booking', {
//         data: postAPIRequest
//     });

//     // Convert response to JSON
//     const jsonPOSTAPIResponse = await postAPIResponse.json();

//     // Print API response
//     console.log('POST API Response:' + JSON.stringify(jsonPOSTAPIResponse, null, 2));

//     // Validate response status
//     expect(postAPIResponse.status()).toBe(200);

//     // Validate status text
//     expect(postAPIResponse.statusText()).toBe('OK');

//     // Validate response header
//     expect(postAPIResponse.headers()['content-type']).toContain('application/json');

//     // Validate property/key names
//     expect(jsonPOSTAPIResponse.booking).toHaveProperty('firstname');
//     expect(jsonPOSTAPIResponse.booking).toHaveProperty('lastname');

//     expect(jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkin');
//     expect(jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkout');

//     // Validate API response body
//     expect(jsonPOSTAPIResponse.bookingid).toBeGreaterThan(0);
//     expect(jsonPOSTAPIResponse.booking.firstname).toBe('Midhun');
//     expect(jsonPOSTAPIResponse.booking.lastname).toBe('Tupakula');
//     expect(jsonPOSTAPIResponse.booking.totalprice).toBe(1000);

//     expect(jsonPOSTAPIResponse.booking.bookingdates.checkin).toBe('2018-12-13');
//     expect(jsonPOSTAPIResponse.booking.bookingdates.checkout).toBe('2022-08-04');

//     expect(jsonPOSTAPIResponse.booking.additionalneeds).toBe('Breakfast');

// });