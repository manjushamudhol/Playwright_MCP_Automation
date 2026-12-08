import { expect, test } from "@playwright/test";

test('gets a booking by id', async ({ request }) => {
	const booking = {
		firstname: 'Jim',
		lastname: 'Brown',
		totalprice: 111,
		depositpaid: true,
		bookingdates: {
			checkin: '2018-01-01',
			checkout: '2019-01-01',
		},
		additionalneeds: 'Breakfast',
	};

	const createResponse = await request.post(
		'https://restful-booker.herokuapp.com/booking',
		{
			headers: { 'Content-Type': 'application/json' },
			data: booking,
		},
	);

	expect(createResponse.status()).toBe(200);
	const { bookingid } = await createResponse.json();
	expect(bookingid).toEqual(expect.any(Number));
    //console.log(`Created booking with ID: ${bookingid}`);

	const response = await request.get(
		`https://restful-booker.herokuapp.com/booking/${bookingid}`,
	);

	expect(response.status()).toBe(200);
	console.log(`Created booking with ID: ${bookingid}`);
    await expect(response.json()).resolves.toEqual(booking);
});