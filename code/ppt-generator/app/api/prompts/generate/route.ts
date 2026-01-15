const NOT_IMPLEMENTED_BODY = JSON.stringify({ error: "Not implemented" });
const NOT_IMPLEMENTED_HEADERS = { "content-type": "application/json" };

export async function POST() {
  return new Response(NOT_IMPLEMENTED_BODY, {
    status: 501,
    headers: NOT_IMPLEMENTED_HEADERS,
  });
}
