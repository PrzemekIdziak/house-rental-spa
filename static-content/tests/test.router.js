import router from "../router.js";
import { getHome } from "../spa/handlers/homeHandlers.js";

describe('Router', function () {

    beforeEach(function () {
        // limpa as rotas entre testes para não acumular estado
        router.clearRoutes()
    })

    it('should find getHome for static route "home"', function () {
        router.addRouteHandler("home", getHome)

        const handler = router.getRouteHandler("home")

        // o handler devolvido é um wrapper, invocamo-lo com um div e verificamos que não lança erro
        const div = document.createElement("div")
        ;(function () { handler(div) }).should.not.throw()
    })

    it('should match dynamic route "locations/:id" and extract id', function () {
        let capturedParams = null

        router.addRouteHandler("locations/:id", (mainContent, params) => {
            capturedParams = params
        })

        const handler = router.getRouteHandler("locations/3")
        const div = document.createElement("div")
        handler(div)

        capturedParams.should.deep.equal({ id: "3" })
    })

    it('should match dynamic route "users/:id" and extract id', function () {
        let capturedParams = null

        router.addRouteHandler("users/:id", (mainContent, params) => {
            capturedParams = params
        })

        const handler = router.getRouteHandler("users/42")
        const div = document.createElement("div")
        handler(div)

        capturedParams.should.deep.equal({ id: "42" })
    })

    it('should redirect to home for unknown route', function () {
        let redirected = false
        router.addDefaultNotFoundRouteHandler(() => { redirected = true })

        const handler = router.getRouteHandler("rota-que-nao-existe")
        handler()

        redirected.should.equal(true)
    })

    it('should return notFound handler for unknown route', function () {
        let notFoundCalled = false
        router.addDefaultNotFoundRouteHandler(() => { notFoundCalled = true })

        const handler = router.getRouteHandler("rota-que-nao-existe")
        handler()

        notFoundCalled.should.equal(true)
    })

    it('should not match route with different number of segments', function () {
        let notFoundCalled = false
        router.addRouteHandler("locations/:id", (mainContent, params) => {})
        router.addDefaultNotFoundRouteHandler(() => { notFoundCalled = true })

        // "locations/3/children" tem 3 segmentos, "locations/:id" só tem 2
        const handler = router.getRouteHandler("locations/3/children")
        handler()

        notFoundCalled.should.equal(true)
    })

    it('should match first registered route when two routes could match', function () {
        let firstCalled = false
        let secondCalled = false

        router.addRouteHandler("users/:id", () => { firstCalled = true })
        router.addRouteHandler("users/:id", () => { secondCalled = true })

        const handler = router.getRouteHandler("users/1")
        const div = document.createElement("div")
        handler(div)

        firstCalled.should.equal(true)
        secondCalled.should.equal(false)
    })

    it('should handle empty string path by not matching any route', function () {
        let notFoundCalled = false
        router.addRouteHandler("home", () => {})
        router.addDefaultNotFoundRouteHandler(() => { notFoundCalled = true })

        const handler = router.getRouteHandler("")
        handler()

        notFoundCalled.should.equal(true)
    })

    it('should match dynamic route "houses/:hid/bookings" and extract hid', function () {
        let capturedParams = null

        router.addRouteHandler("houses/:hid/bookings", (mainContent, params) => {
            capturedParams = params
        })

        const handler = router.getRouteHandler("houses/42/bookings")

        const div = document.createElement("div")
        handler(div)

        capturedParams.should.deep.equal({ hid: "42" })
    })

    it('should match dynamic route "bookings/:id" and extract id', function () {
        let capturedParams = null

        router.addRouteHandler("bookings/:id", (mainContent, params) => {
            capturedParams = params
        })

        const handler = router.getRouteHandler("bookings/99")

        const div = document.createElement("div")
        handler(div)

        capturedParams.should.deep.equal({ id: "99" })
    })

    it('should match static route "houses"', function () {
        let called = false

        router.addRouteHandler("houses", (mainContent, params) => {
            called = true
        })

        const handler = router.getRouteHandler("houses")

        handler(document.createElement("div"))

        called.should.equal(true)
    })

    it('should match dynamic route "houses/:id" and extract id', function () {
        let captured = null

        router.addRouteHandler("houses/:id", (mainContent, params) => {
            captured = params
        })

        const handler = router.getRouteHandler("houses/5")

        handler(document.createElement("div"))

        captured.should.deep.equal({ id: "5" })
    })

    it('should match dynamic route "users/:id/bookings" and extract id', function () {
        let capturedParams = null;

        router.addRouteHandler("users/:id/bookings", (mainContent, params) => {
            capturedParams = params;
        });

        const handler = router.getRouteHandler("users/42/bookings");

        const div = document.createElement("div");
        handler(div);

        capturedParams.should.deep.equal({ id: "42" });
    });
})
