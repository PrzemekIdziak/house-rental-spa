import { fetchUserDetails, fetchUserBookings } from "../spa/services/userServices.js";
import { getToken } from "../spa/utils/token.js";

describe('User Services', function () {
    let originalFetch;

    beforeEach(function () {
        originalFetch = globalThis.fetch;
    });

    afterEach(function () {
        globalThis.fetch = originalFetch;
    });

    it('fetchUserDetails should return user object', async function () {
        globalThis.fetch = async (url, options) => {
            url.should.equal("/users/1");
            options.headers.Authorization.should.equal("Bearer " + getToken());
            return { ok: true, json: async () => ({ id: 1, name: "Alice" }) };
        };

        const result = await fetchUserDetails(1);
        result.name.should.equal("Alice");
    });

    it('fetchUserBookings should handle pagination', async function () {
        globalThis.fetch = async (url) => {
            url.should.equal("/users/1/bookings?skip=2&limit=5");
            return { ok: true, json: async () => ([]) };
        };

        await fetchUserBookings(1, 2, 5);
    });

    it('fetchUserDetails should throw an error on 401 Unauthorized', async function () {
        globalThis.fetch = async () => ({
            ok: false,
            status: 401
        });

        try {
            await fetchUserDetails(1);
            throw new Error("Test failed: Should have thrown an error");
        } catch (err) {
            err.message.should.equal("Failed to fetch user (status: 401)");
        }
    });

    it('fetchUserBookings should throw a generic error if the response is not ok', async function () {
        globalThis.fetch = async () => ({
            ok: false,
            status: 500
        });

        try {
            await fetchUserBookings(1, 0, 2);
            throw new Error("Test failed: Should have thrown an error");
        } catch (err) {
            err.message.should.equal("Failed to fetch user bookings");
        }
    });
});