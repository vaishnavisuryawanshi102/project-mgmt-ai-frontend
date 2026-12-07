import axiosInstance from "./axiosInstance";

// Create project
export const createProject = (data) => {
    return axiosInstance.post("/project", data);
};

// Get all projects (Admin)
export const getAllProjects = () => {
    return axiosInstance.get("/project/getAllProjects");
};

// Get projects created by manager
export const getProjectsByManager = () => {
    return axiosInstance.get("/project/getProjectsByManager");
};

// Get projects assigned to logged-in user
export const getMyProjects = () => {
    return axiosInstance.get("/project/getMyProjects");
};

// Get single project
export const getProjectById = (id) => {
    return axiosInstance.get(`/project/myProject/${id}`);
};

// Edit project
export const editProject = (id, data) => {
    return axiosInstance.put(`/project/editProject/${id}`, data);
};

// Update project status
export const updateProjectStatus = (id, status) => {
    return axiosInstance.patch(`/project/projectStatusUpdate/${id}`, {
        status
    });
};

// Delete project
export const deleteProject = (id) => {
    return axiosInstance.delete(`/project/deleteProject/${id}`);
};

// Total projects count
export const getTotalProjectsCount = () => {
    return axiosInstance.get("/project/totalProjectsCount");
};