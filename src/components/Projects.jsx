
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

import {
    getAllProjects,
    getProjectsByManager,
    deleteProject
} from "../API/projectAPI";

import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectFrom";
const Projects = () => {
    const { user } = useSelector((state) => state.auth);

    const [projects, setProjects] = useState([]);
    const [selectedProject, setSelectedProject] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);

    async function fetchProjects() {
        try {
            setLoading(true);

            const response =
                user?.role === "admin"
                    ? await getAllProjects()
                    : await getProjectsByManager();

            if (response.data.success) {
                setProjects(response.data.projects);
            }
        } catch (error) {
            toast.error(
                error.response?.data?.msg || "Unable to fetch projects"
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (user?.role) {
            fetchProjects();
        }
    }, [user?.role]);

    function handleCreate() {
        setSelectedProject(null);
        setShowForm(true);
    }

    function handleEdit(project) {
        setSelectedProject(project);
        setShowForm(true);
    }

    async function handleDelete(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmDelete) return;

        try {
            const response = await deleteProject(id);

            if (response.data.success) {
                toast.success(response.data.msg);
                fetchProjects();
            }
        } catch (error) {
            toast.error(
                error.response?.data?.msg || "Unable to delete project"
            );
        }
    }

    function handleSuccess() {
        setShowForm(false);
        setSelectedProject(null);
        fetchProjects();
    }

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" />
                <p className="mt-2">Loading projects...</p>
            </div>
        );
    }

    return (
        <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="mb-1">Projects</h2>
                    <p className="text-muted mb-0">
                        Manage your projects
                    </p>
                </div>

                {!showForm && (
                    <button
                        className="btn btn-primary"
                        onClick={handleCreate}
                    >
                        + Create Project
                    </button>
                )}
            </div>

            {showForm ? (
                <ProjectForm
                    project={selectedProject}
                    onSuccess={handleSuccess}
                    onCancel={() => setShowForm(false)}
                />
            ) : (
                <div className="row g-4">
                    {projects.map((project) => (
                        <div
                            className="col-xl-4 col-md-6"
                            key={project._id}
                        >
                            <ProjectCard
                                project={project}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                canManage={true}
                            />
                        </div>
                    ))}

                    {projects.length === 0 && (
                        <div className="col-12">
                            <div className="alert alert-info">
                                No projects found. Create your first project.
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Projects;