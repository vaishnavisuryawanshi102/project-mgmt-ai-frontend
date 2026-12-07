
import axiosInstance from "./axiosInstance";

export const getTasksByProject = (projectID) =>
  axiosInstance.get(`/task/getTasksByProject/${projectID}`);

export const createTask = (formData) =>
  axiosInstance.post("/task", formData);

export const updateTask = (id, formData) =>
  axiosInstance.put(`/task/updateTask/${id}`, formData);

export const deleteTask = (id) =>
  axiosInstance.delete(`/task/deleteTask/${id}`);

export const updateTaskStatus = (id, status) =>
  axiosInstance.patch(`/task/statusUpdate/${id}`, { status });
