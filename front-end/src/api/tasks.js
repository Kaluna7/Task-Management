import { api } from "./client";

export const getTasks = (params = {}) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.set(key, value);
    }
  });

  const qs = query.toString();
  return api.get(`/tasks${qs ? `?${qs}` : ""}`);
};

export const getTaskById = (id) => api.get(`/tasks/${id}`);

export const createTask = (payload) => api.post("/tasks", payload);

export const updateTask = (id, payload) => api.put(`/tasks/${id}`, payload);

export const updateTaskStatus = (id, status) =>
  api.patch(`/tasks/${id}/status`, { status });

export const deleteTask = (id) => api.delete(`/tasks/${id}`);
