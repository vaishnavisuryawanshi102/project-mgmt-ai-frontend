import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import axiosInstance from "../API/axiosInstance";
import {
    createProject,
    editProject
} from "../API/projectAPI";

const ProjectForm = ({ project, onSuccess, onCancel }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        startDate: "",
        endDate: "",
        members: []
    });

    useEffect(() => {
        fetchUsers();

        if (project) {
            setFormData({
                title: project.title || "",
                description: project.description || "",
                startDate: project.startDate
                    ? project.startDate.substring(0, 10)
                    : "",
                endDate: project.endDate
                    ? project.endDate.substring(0, 10)
                    : "",
                members: project.members?.map((member) =>
                    typeof member === "object" ? member._id : member
                ) || []
            });
        }
    }, [project]);

    async function fetchUsers() {
        try {
            const response = await axiosInstance.get(
                "/user/getAllUsers"
            );

            if (response.data.success) {
                setUsers(response.data.users);
            }
        } catch (error) {
            toast.error("Unable to fetch users");
        }
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    function handleMembersChange(e) {
        const selectedMembers = Array.from(
            e.target.selectedOptions,
            (option) => option.value
        );

        setFormData({
            ...formData,
            members: selectedMembers
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setLoading(true);

            let response;

            if (project) {
                response = await editProject(project._id, formData);
            } else {
                response = await createProject(formData);
            }

            if (response.data.success) {
                toast.success(response.data.msg);
                onSuccess();
            }

        } catch (error) {
            toast.error(
                error.response?.data?.msg || "Project operation failed"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="card shadow-sm border-0">
            <div className="card-header bg-white">
                <h5 className="mb-0">
                    {project ? "Edit Project" : "Create Project"}
                </h5>
            </div>

            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">
                            Project Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            className="form-control"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Description
                        </label>

                        <textarea
                            name="description"
                            className="form-control"
                            rows="4"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Start Date
                            </label>

                            <input
                                type="date"
                                name="startDate"
                                className="form-control"
                                value={formData.startDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                End Date
                            </label>

                            <input
                                type="date"
                                name="endDate"
                                className="form-control"
                                value={formData.endDate}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Project Members
                        </label>

                        <select
                            multiple
                            className="form-select"
                            value={formData.members}
                            onChange={handleMembersChange}
                            size="5"
                        >
                            {users
                                .filter((user) => user.role === "user")
                                .map((user) => (
                                    <option
                                        key={user._id}
                                        value={user._id}
                                    >
                                        {user.name} - {user.email}
                                    </option>
                                ))}
                        </select>

                        <small className="text-muted">
                            Hold Ctrl (Windows) or Command (Mac)
                            to select multiple members.
                        </small>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary me-2"
                        disabled={loading}
                    >
                        {loading
                            ? "Saving..."
                            : project
                            ? "Update Project"
                            : "Create Project"}
                    </button>

                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProjectForm;