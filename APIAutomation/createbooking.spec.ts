import { expect, test } from "@playwright/test";

test('creates a booking', async ({ request }) => {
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

	const response = await request.post(
		'https://restful-booker.herokuapp.com/booking',
		{
			headers: { 'Content-Type': 'application/json' },
			data: booking,
		},
	);

	expect(response.status()).toBe(200);

	const body = await response.json();
	expect(body.bookingid).toEqual(expect.any(Number));
	expect(body.booking).toEqual(booking);
});

