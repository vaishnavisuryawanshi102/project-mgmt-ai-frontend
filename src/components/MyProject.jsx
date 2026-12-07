import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { getMyProjects } from "../API/projectAPI";
import ProjectCard from "../components/ProjectCard";

const MyProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    async function fetchProjects() {
        try {
            const response = await getMyProjects();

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
        fetchProjects();
    }, []);

    if (loading) {
        return <p>Loading your projects...</p>;
    }

    return (
        <div className="container-fluid">
            <h2 className="mb-4">My Projects</h2>

            <div className="row g-4">
                {projects.map((project) => (
                    <div
                        className="col-xl-4 col-md-6"
                        key={project._id}
                    >
                        <ProjectCard
                            project={project}
                            canManage={false}
                        />
                    </div>
                ))}

                {projects.length === 0 && (
                    <div className="col-12">
                        <div className="alert alert-info">
                            You are not assigned to any projects yet.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyProjects;