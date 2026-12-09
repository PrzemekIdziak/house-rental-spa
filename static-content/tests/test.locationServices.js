import { fetchLocationDetails, createLocationRequest } from "../spa/services/locationServices.js";

describe('Location Services', function () {
    let originalFetch;

    beforeEach(function () {
        originalFetch = globalThis.fetch;
    });

    afterEach(function () {
        globalThis.fetch = originalFetch;
    });

    it('createLocationRequest should send a POST with proper payload', async function () {
        globalThis.fetch = async (url, options) => {
            url.should.equal("/locations");
            options.method.should.equal("POST");

            const body = JSON.parse(options.body);
            body.name.should.equal("Lisboa");
            body.type.should.equal("REGION");
            body.parentId.should.equal(1);

            return { status: 201, json: async () => ({ locationId: 2 }) };
        };

        const result = await createLocationRequest({ name: "Lisboa", type: "REGION", parentId: 1 });
        result.locationId.should.equal(2);
    });

    it('fetchLocationDetails should fetch location AND parent if parentId exists', async function () {
        globalThis.fetch = async (url) => {
            if (url.endsWith("/locations/2")) {
                return { ok: true, json: async () => ({ id: 2, name: "Lisboa", parentId: 1 }) };
            }
            if (url.endsWith("/locations/1")) {
                return { ok: true, json: async () => ({ id: 1, name: "Portugal", parentId: null }) };
            }
            throw new Error("Unexpected fetch call");
        };

        const result = await fetchLocationDetails(2);

        result.location.name.should.equal("Lisboa");
        result.parent.name.should.equal("Portugal");
    });

    it('createLocationRequest should extract and throw the exact server message on 422 Unprocessable Entity', async function () {
        globalThis.fetch = async () => ({
            status: 422,
            text: async () => "Invalid location hierarchy: COUNTRY cannot be a child of REGION"
        });

        try {
            await createLocationRequest({ name: "Spain", type: "COUNTRY", parentId: 2 });
            throw new Error("Test failed: Should have thrown an error");
        } catch (err) {
            err.message.should.equal("Invalid location hierarchy: COUNTRY cannot be a child of REGION");
        }
    });

    it('fetchLocationDetails should safely return the location even if the parent fetch fails (404)', async function () {
        globalThis.fetch = async (url) => {
            if (url.endsWith("/locations/2")) {
                return { ok: true, json: async () => ({ id: 2, name: "Lisboa", parentId: 999 }) };
            }
            if (url.endsWith("/locations/999")) {
                return { ok: false, status: 404 };
            }
            throw new Error("Unexpected fetch");
        };

        const result = await fetchLocationDetails(2);

        result.location.name.should.equal("Lisboa");
        (result.parent === null).should.be.true;
    });
});