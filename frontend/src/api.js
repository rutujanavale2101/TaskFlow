const API_URL = "http://localhost:5000/api/tasks";

async function request(path = "", options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an unreadable response.");
  }

  if (!response.ok || result.success === false) {
    throw new Error(result.message || "The request could not be completed.");
  }

  return result.data;
}

export const taskApi = {
  getAll: () => request(),
  getById: (id) => request(`/${encodeURIComponent(id)}`),
  create: (task) =>
    request("", {
      method: "POST",
      body: JSON.stringify(task),
    }),
  update: (id, task) =>
    request(`/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(task),
    }),
  remove: (id) =>
    request(`/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),
};
