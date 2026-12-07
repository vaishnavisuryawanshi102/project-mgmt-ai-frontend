import axiosInstance from "./axiosInstance";

// Register
export const registerUser = (formData) => {
    return axiosInstance.post("/user/register", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });
};

// Login
export const loginUser = (userData) => {
    return axiosInstance.post("/user", userData);
};

// Get logged-in user
export const getUserInfo = () => {
    return axiosInstance.get("/user");
};

// Update profile
export const updateProfile = (formData) => {
    return axiosInstance.put("/user/updateProfile", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });
};

// Update password
export const passwordUpdate = (passwordData) => {
    return axiosInstance.patch("/user/passwordUpdate", passwordData);
};

// Get all users (Admin)
export const getAllUsers = () => {
    return axiosInstance.get("/user/getAllUsers");
};

// Get all managers (Admin)
export const getAllManagers = () => {
    return axiosInstance.get("/user/getAllManagers");
};