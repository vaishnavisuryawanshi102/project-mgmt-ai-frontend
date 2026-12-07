import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { getAllManagers } from "../API/userAPI";

const Managers = () => {
    const [managers, setManagers] = useState([]);
    const [loading, setLoading] = useState(true);

    async function fetchManagers() {
        try {
            const response = await getAllManagers();

            if (response.data.success) {
                setManagers(response.data.managers);
            }
        } catch (error) {
            toast.error(
                error.response?.data?.msg || "Unable to fetch managers"
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchManagers();
    }, []);

    if (loading) {
        return <p>Loading managers...</p>;
    }

    return (
        <div className="container-fluid">
            <h2 className="mb-4">All Managers</h2>

            <div className="card border-0 shadow-sm">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-dark">
                            <tr>
                                <th>Profile</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Contact</th>
                            </tr>
                        </thead>

                        <tbody>
                            {managers.map((manager) => (
                                <tr key={manager._id}>
                                    <td>
                                        <img
                                            src={
                                                manager.profileImage ||
                                                "https://placehold.co/40x40?text=M"
                                            }
                                            alt="Manager"
                                            width="40"
                                            height="40"
                                            className="rounded-circle"
                                            style={{ objectFit: "cover" }}
                                        />
                                    </td>

                                    <td>{manager.name}</td>
                                    <td>{manager.email}</td>
                                    <td>{manager.contactNumber}</td>
                                </tr>
                            ))}

                            {managers.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="text-center">
                                        No managers found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Managers;