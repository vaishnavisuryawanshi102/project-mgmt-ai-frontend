
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getAllUsers } from "../API/userAPI";

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            setLoading(true);

            const response = await getAllUsers();

            console.log("Users API Response:", response.data);

            if (response.data.success) {
                setUsers(
                    Array.isArray(response.data.users)
                        ? response.data.users
                        : []
                );
            } else {
                setUsers([]);
                toast.error(
                    response.data.msg || "Unable to fetch users"
                );
            }

        } catch (error) {
            console.log("Fetch Users Error:", error);

            setUsers([]);

            toast.error(
                error.response?.data?.msg || "Unable to fetch users"
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    if (loading) {
        return (
            <div className="text-center mt-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading Users...</p>
            </div>
        );
    }

    return (
        <div className="container-fluid p-0">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold">All Users</h2>
                    <p className="text-muted mb-0">
                        Total Users: {users.length}
                    </p>
                </div>

                <button
                    className="btn btn-primary"
                    onClick={fetchUsers}
                >
                    Refresh
                </button>
            </div>

            <div className="card border-0 shadow-sm">
                <div className="table-responsive">

                    <table className="table table-hover align-middle mb-0">

                        <thead className="table-dark">
                            <tr>
                                <th>Profile</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Contact</th>
                                <th>Role</th>
                            </tr>
                        </thead>

                        <tbody>

                            {users.length > 0 ? (

                                users.map((user) => (

                                    <tr key={user._id}>

                                        <td>
                                            <img
                                                src={
                                                    user.profileImage ||
                                                    "https://placehold.co/45x45?text=U"
                                                }
                                                alt={user.name || "User"}
                                                width="45"
                                                height="45"
                                                className="rounded-circle"
                                                style={{
                                                    objectFit: "cover",
                                                    border: "2px solid #dee2e6"
                                                }}
                                                onError={(e) => {
                                                    e.currentTarget.onerror = null;
                                                    e.currentTarget.src =
                                                        "https://placehold.co/45x45?text=U";
                                                }}
                                            />
                                        </td>

                                        <td className="fw-semibold">
                                            {user.name || "N/A"}
                                        </td>

                                        <td>
                                            {user.email || "N/A"}
                                        </td>

                                        <td>
                                            {user.contactNumber || "N/A"}
                                        </td>

                                        <td>
                                            <span className="badge bg-secondary text-uppercase">
                                                {user.role || "user"}
                                            </span>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td
                                        colSpan="5"
                                        className="text-center py-4 text-muted"
                                    >
                                        No Users Found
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

export default Users;
