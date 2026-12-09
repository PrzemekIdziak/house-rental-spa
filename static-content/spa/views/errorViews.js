import { p } from "../utils/dsl.js";

export function buildErrorView(error) {
    return p({ class: "text-danger mt-3" }, "Error: " + error.message);
}