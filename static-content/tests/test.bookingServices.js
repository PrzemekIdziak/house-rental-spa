import {
    fetchBookings,
    fetchBookingFullDetails,
    deleteBookingRequest,
    createBookingRequest
} from "../spa/services/bookingServices.js";
import { getToken } from "../spa/utils/token.js";

describe('Booking Services', function () {
    let originalFetch;

    //we save the real fetch function
    beforeEach(function () {
        originalFetch = globalThis.fetch;
    });

    //we restore the real fetch function
    afterEach(function () {
        globalThis.fetch = originalFetch;
    });

    it('fetchBookings should call the correct URL and return JSON data', async function () {
        globalThis.fetch = async (url, options) => {
            url.should.equal("/bookings?hid=1&skip=0&limit=2");
            options.headers.Authorization.should.equal("Bearer " + getToken());

            return {
                ok: true,
                json: async () => [{ id: 1, startDate: "2026-08-01" }]
            };
        };

        const result = await fetchBookings(1, 0, 2);

        result.should.be.an('array');
        result[0].id.should.equal(1);
    });

    it('createBookingRequest should send a POST request with the correct body', async function () {
        globalThis.fetch = async (url, options) => {
            url.should.equal("/bookings");
            options.method.should.equal("POST");
            options.headers["Content-Type"].should.equal("application/json");

            const body = JSON.parse(options.body);
            body.hid.should.equal(1);
            body.startDate.should.equal("2026-07-01");
            body.endDate.should.equal("2026-07-10");

            return {
                status: 201,
                json: async () => ({ id: 42 })
            };
        };

        const result = await createBookingRequest(1, "2026-07-01", "2026-07-10");
        result.id.should.equal(42);
    });

    it('createBookingRequest should throw an error if status is not 201', async function () {
        globalThis.fetch = async () => {
            return {
                status: 409,
                text: async () => "The house is not available"
            };
        };

        try {
            await createBookingRequest(1, "2026-07-01", "2026-07-10");
            throw new Error("Test failed: Should have thrown an error");
        } catch (err) {
            err.message.should.equal("The house is not available");
        }
    });

    it('deleteBookingRequest should send a DELETE request', async function () {
        globalThis.fetch = async (url, options) => {
            url.should.equal("/bookings/99");
            options.method.should.equal("DELETE");
            return { status: 204 };
        };

        await deleteBookingRequest(99);
    });

    it('deleteBookingRequest should throw an error if status is not 204', async function () {
        globalThis.fetch = async () => ({ status: 404 });

        try {
            await deleteBookingRequest(99);
            throw new Error("Test failed: Should have thrown an error");
        } catch (err) {
            err.message.should.equal("Failed to delete");
        }
    });

    it('fetchBookingFullDetails should make multiple concurrent requests and bundle the result', async function () {
        globalThis.fetch = async (url) => {
            if (url.includes("/bookings/1")) {
                return { ok: true, json: async () => ({ id: 1, houseId: 2, userId: 3 }) };
            }
            if (url.includes("/houses/2")) {
                return { ok: true, json: async () => ({ id: 2, title: "Beach House" }) };
            }
            if (url.includes("/users/3")) {
                return { ok: true, json: async () => ({ id: 3, name: "Alice" }) };
            }
            throw new Error("Unexpected URL called: " + url);
        };

        const result = await fetchBookingFullDetails(1);

        result.booking.id.should.equal(1);
        result.house.title.should.equal("Beach House");
        result.user.name.should.equal("Alice");
    });
});