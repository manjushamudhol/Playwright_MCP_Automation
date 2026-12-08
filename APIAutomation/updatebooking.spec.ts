import { expect, test } from "@playwright/test";

test("updates an existing booking", async ({ request }) => {
	const originalBooking = {
		firstname: "Jim",
		lastname: "Brown",
		totalprice: 111,
		depositpaid: true,
		bookingdates: {
			checkin: "2018-01-01",
			checkout: "2019-01-01",
		},
		additionalneeds: "Breakfast",
	};

	const createResponse = await request.post(
		"https://restful-booker.herokuapp.com/booking",
		{
			headers: { "Content-Type": "application/json" },
			data: originalBooking,
		},
	);

	expect(createResponse.status()).toBe(200);
	const { bookingid } = await createResponse.json();

	const authResponse = await request.post(
		"https://restful-booker.herokuapp.com/auth",
		{
			headers: { "Content-Type": "application/json" },
			data: {
				username: "admin",
				password: "password123",
			},
		},
	);

	expect(authResponse.status()).toBe(200);
	const { token } = await authResponse.json();

	const updatedBooking = {
		firstname: "James",
		lastname: "Brown",
		totalprice: 111,
		depositpaid: true,
		bookingdates: {
			checkin: "2018-01-01",
			checkout: "2019-01-01",
		},
		additionalneeds: "Breakfast",
	};

	const response = await request.put(
		`https://restful-booker.herokuapp.com/booking/${bookingid}`,
		{
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json",
				Cookie: `token=${token}`,
			},
			data: updatedBooking,
		},
	);

	expect(response.status()).toBe(200);
	expect(await response.json()).toEqual(updatedBooking);
});