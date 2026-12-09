const routes = []
let notFoundRouteHandler = () => { throw "Route handler for unknown routes not defined" }

function addRouteHandler(pathTemplate, handler){
    routes.push({pathTemplate, handler})
}
function addDefaultNotFoundRouteHandler(notFoundRH) {
    notFoundRouteHandler = notFoundRH
}

function matchRoute(pathTemplate, path){
    const pathTemplateParts = pathTemplate.split("/")
    const pathParts = path.split("/")

    if(pathTemplateParts.length !== pathParts.length) return null

    const params = {}
    for(let i = 0; i < pathTemplateParts.length; i++){
        const ptp = pathTemplateParts[i]
        const pp = pathParts[i]

        if(ptp.startsWith(":")){    // Dynamic path part, e.g. ":id"
            const paramName = ptp.slice(1)
            params[paramName] = pp
        } else if(ptp !== pp){   // Static path part, e.g. "students"
            return null
        }
    }
    return params
}

function getRouteHandler(path){
    const [pathOnly, queryString] = path.split('?')
    const queryParams = {}

    if (queryString) {
        queryString.split('&').forEach(pair => {
            const [key, value] = pair.split('=')
            if (key) queryParams[decodeURIComponent(key)] = decodeURIComponent(value ?? '')
        })
    }
    for (const route of routes) {
        const params = matchRoute(route.pathTemplate, pathOnly)
        if (params !== null) {  // Route matches the path, return a handler that includes the extracted params
            const allParams = { ...params, ...queryParams }
            return (mainContent) => route.handler(mainContent, allParams)
        }
    }
    return notFoundRouteHandler
}

function clearRoutes() {
    routes.length = 0
}

const router = {
    addRouteHandler,
    getRouteHandler,
    addDefaultNotFoundRouteHandler,
    clearRoutes
}

export default router