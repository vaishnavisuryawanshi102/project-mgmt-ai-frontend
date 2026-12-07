import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProjectById, updateProjectStatus } from "../API/projectAPI";
import ProjectTasks from "./ProjectTask";
import { toast } from "react-toastify";

const ProjectDetails = () => {
    const { id } = useParams();

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);

    async function fetchProject() {
        try {
            setLoading(true);

            const res = await getProjectById(id);

            setProject(res.data.project || res.data);
        } catch (error) {
            toast.error("Failed to fetch project details");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProject();
    }, [id]);

    async function handleProjectStatus(status) {
        try {
            await updateProjectStatus(id, status);

            toast.success("Project status updated");

            fetchProject();
        } catch (error) {
            toast.error("Failed to update project status");
        }
    }

    if (loading) {
        return (
            <div className="text-center mt-5">
                <div className="spinner-border text-primary"></div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="alert alert-danger">
                Project not found
            </div>
        );
    }

    return (
        <div className="container-fluid py-4">
            {/* Project Details */}
            <div className="card shadow-sm">
                <div className="card-header">
                    <h4 className="mb-0">Project Details</h4>
                </div>

                <div className="card-body">
                    <h5>{project.title}</h5>

                    <p className="text-muted">
                        {project.description}
                    </p>

                    <div className="row">
                        <div className="col-md-4 mb-3">
                            <strong>Start Date:</strong>
                            <p>
                                {project.startDate
                                    ? new Date(
                                          project.startDate
                                      ).toLocaleDateString()
                                    : "-"}
                            </p>
                        </div>

                        <div className="col-md-4 mb-3">
                            <strong>End Date:</strong>
                            <p>
                                {project.endDate
                                    ? new Date(
                                          project.endDate
                                      ).toLocaleDateString()
                                    : "-"}
                            </p>
                        </div>

                        <div className="col-md-4 mb-3">
                            <strong>Status:</strong>

                            <select
                                className="form-select"
                                value={project.status}
                                onChange={(e) =>
                                    handleProjectStatus(
                                        e.target.value
                                    )
                                }
                            >
                                <option value="pending">
                                    Pending
                                </option>

                                <option value="in-progress">
                                    In Progress
                                </option>

                                <option value="completed">
                                    Completed
                                </option>
                            </select>
                        </div>
                    </div>

                    <hr />

                    <strong>Project Members</strong>

                    <div className="mt-2">
                        {project.members?.length > 0 ? (
                            project.members.map((member) => (
                                <span
                                    key={member._id}
                                    className="badge bg-secondary me-2 mb-2"
                                >
                                    {member.name}
                                </span>
                            ))
                        ) : (
                            <p className="text-muted">
                                No members assigned
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Separate Project Tasks Component */}
            <ProjectTasks
                project={project}
            />
        </div>
    );
};

export default ProjectDetails;