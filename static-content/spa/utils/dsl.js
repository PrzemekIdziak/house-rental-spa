function createElement(tag, attributes = {}, ...children) {
    const element = document.createElement(tag);

    if (attributes) {
        for (const [key, value] of Object.entries(attributes)) {

            //Event Listeners (e.g., onclick, onchange)
            if (key.startsWith("on") && typeof value === "function") {
                const eventName = key.substring(2).toLowerCase(); //"onclick" -> "click"
                element.addEventListener(eventName, value);
            }
            //"class" attribute
            else if (key === "class" || key === "className") {
                element.className = value;
            }
            //other standard HTML attributes (href, id, type)
            else {
                element.setAttribute(key, value);
            }
        }
    }

    children.forEach(child => {
        if (child === null || child === undefined) return;

        if (typeof child === "string" || typeof child === "number") {
            element.appendChild(document.createTextNode(child.toString()));
        }
        else if (child instanceof Node) {
            element.appendChild(child);
        }
    });

    return element;
}

export const div = (attrs, ...children) => createElement("div", attrs, ...children);
export const h1 = (attrs, ...children) => createElement("h1", attrs, ...children);
export const p = (attrs, ...children) => createElement("p", attrs, ...children);
export const ul = (attrs, ...children) => createElement("ul", attrs, ...children);
export const li = (attrs, ...children) => createElement("li", attrs, ...children);
export const a = (attrs, ...children) => createElement("a", attrs, ...children);
export const span = (attrs, ...children) => createElement("span", attrs, ...children);
export const button = (attrs, ...children) => createElement("button", attrs, ...children);
export const input = (attrs, ...children) => createElement("input", attrs, ...children);
export const h4 = (attrs, ...children) => createElement("h4", attrs, ...children);
export const select = (attrs, ...children) => createElement("select", attrs, ...children);
export const option = (attrs, ...children) => createElement("option", attrs, ...children);
export const label = (attrs, ...children) => createElement("label", attrs, ...children);
export const table = (attrs, ...children) => createElement("table", attrs, ...children);
export const thead = (attrs, ...children) => createElement("thead", attrs, ...children);
export const tbody = (attrs, ...children) => createElement("tbody", attrs, ...children);
export const tr = (attrs, ...children) => createElement("tr", attrs, ...children);
export const th = (attrs, ...children) => createElement("th", attrs, ...children);
export const td = (attrs, ...children) => createElement("td", attrs, ...children);