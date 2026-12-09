import router from "./router.js";
import { getHome } from "./spa/handlers/homeHandlers.js";
import { getHouseDetails, getHouses, getAvailableDays, getCreateHouseView, getBookingsByInterval} from "./spa/handlers/houseHandlers.js";
import { getLocationDetails, getCreateLocationView } from "./spa/handlers/locationHandlers.js";
import { getUserDetails, getUserBookings, getSignUpView, getLoginView } from "./spa/handlers/userHandlers.js";
import { getBookings, getBookingDetails, getCreateBookingView} from "./spa/handlers/bookingHandlers.js";
import { updateNavbar } from "./spa/utils/navBar.js"

window.addEventListener('load', loadHandler)
window.addEventListener('hashchange', hashChangeHandler)

function loadHandler(){
    router.addRouteHandler("home", getHome)
    router.addRouteHandler("users/signup", getSignUpView);
    router.addRouteHandler("users/login", getLoginView);
    router.addRouteHandler("users/:id", getUserDetails)
    router.addRouteHandler("locations/create", getCreateLocationView)
    router.addRouteHandler("locations/:id",getLocationDetails)
    router.addRouteHandler("houses/:hid/bookings", getBookings)
    router.addRouteHandler("bookings/:id", getBookingDetails)
    router.addRouteHandler("users/:id/bookings", getUserBookings)
    router.addRouteHandler("houses/create", getCreateHouseView)
    router.addRouteHandler("houses/:id", getHouseDetails)
    router.addRouteHandler("houses", getHouses)
    router.addRouteHandler("houses/:id/availability", getAvailableDays)
    router.addRouteHandler("houses/:hid/book", getCreateBookingView)
    router.addRouteHandler("houses/:id/reserved", getBookingsByInterval)
    router.addDefaultNotFoundRouteHandler(() => window.location.hash = "home")

    updateNavbar();
    hashChangeHandler()
}

function hashChangeHandler(){

    const mainContent = document.getElementById("mainContent")
    const path =  window.location.hash.replace("#", "")

    const handler = router.getRouteHandler(path)
    handler(mainContent)
}