import { BASE_PATH } from "./basePath";

const API_ADDRESS = `${BASE_PATH}/api`;

/** Error with the code that the server sends, or "unexpected" if it sends none. */
export class ApiError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

async function request(path, options) {
  let response;
  try {
    response = await fetch(`${API_ADDRESS}${path}`, options);
  } catch {
    throw new ApiError("offline");
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError(body.code ?? "unexpected");
  return body;
}

export function fetchProducts() {
  return request("/products");
}

/** Sends the ids of the products only: personal details never leave the browser. */
export function sendOrder(menus) {
  return request("/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ menus }),
  });
}
