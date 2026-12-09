import {
    fetchHouses,
    fetchAvailableDays,
    fetchHousesFiltered,
    fetchHouseDetails
} from "../spa/services/houseServices.js";
import { getToken } from "../spa/utils/token.js";

describe('House Services', function () {
    let originalFetch;

    beforeEach(function () {
        originalFetch = globalThis.fetch;
    });

    afterEach(function () {
        globalThis.fetch = originalFetch;
    });

    it('fetchHouses should construct URL with skip and limit', async function () {
        globalThis.fetch = async (url, options) => {
            url.should.equal("/houses?skip=0&limit=2");
            options.headers.Authorization.should.equal("Bearer " + getToken());
            return { ok: true, json: async () => ({ houses: [{ id: 1 }] }) };
        };

        const result = await fetchHouses(0, 2);
        result.houses[0].id.should.equal(1);
    });

    it('fetchAvailableDays should request specific month', async function () {
        globalThis.fetch = async (url) => {
            url.should.equal("/houses/1/availability?month=2026-06");
            return { ok: true, json: async () => ({ availableDays: ["2026-06-01"] }) };
        };

        const result = await fetchAvailableDays(1, "2026-06");
        result.availableDays[0].should.equal("2026-06-01");
    });

    it('fetchHousesFiltered should build complex URLSearchParams correctly', async function () {
        globalThis.fetch = async (url) => {
            url.should.include("searchTitle=Beach");
            url.should.include("searchLocation=Lisbon");
            url.should.include("skip=0");
            url.should.include("limit=5");
            return { ok: true, json: async () => ({ houses: [] }) };
        };

        await fetchHousesFiltered("Beach", "Lisbon", 0, 5);
    });

    it('fetchHouseDetails should throw an error on 404 Not Found', async function () {
        globalThis.fetch = async () => ({
            ok: false,
            status: 404
        });

        try {
            await fetchHouseDetails(999);
            throw new Error("Test failed: Should have thrown an error before reaching this line");
        } catch (err) {
            err.message.should.equal("Failed to fetch house details (status: 404)");
        }
    });

    it('fetchHouses should handle a complete network failure', async function () {
        // Mock a scenario where the browser itself fails to reach the server (e.g., no WiFi)
        globalThis.fetch = async () => {
            throw new TypeError("Failed to fetch");
        };

        try {
            await fetchHouses(0, 10);
            throw new Error("Test failed: Should have thrown a network error");
        } catch (err) {
            err.message.should.equal("Failed to fetch");
        }
    });
});