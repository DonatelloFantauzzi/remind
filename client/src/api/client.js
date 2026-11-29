export default async function request(path, { method = "GET", body } = {}) {
  let bodyType;
  let headersType;

  if (body) {
    if (body instanceof FormData) {
      headersType = {};
      bodyType = body;
    } else {
      headersType = { "Content-Type": "application/json" };
      bodyType = JSON.stringify(body);
    }
  } else {
    headersType = {};
    bodyType = undefined;
  }

  const response = await fetch(`/api${path}`, {
    method,
    headers: headersType,
    body: bodyType,
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.error);
    error.status = response.status;
    throw error;
  }

  return data;
}
