
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";

import { updateProfile } from "../API/userAPI";
import { setUser } from "../redux/authSlice";

const Profile = () => {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        contactNumber: "",
        profileImage: null
    });

    // Set user data
    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || "",
                contactNumber: user.contactNumber || "",
                profileImage: null
            });
        }
    }, [user]);

    // Handle input changes
    function handleChange(e) {
        const { name, value, files } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: files ? files[0] : value
        }));
    }

    // Update Profile
    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setLoading(true);

            const data = new FormData();

            data.append("name", formData.name);
            data.append("contactNumber", formData.contactNumber);

            if (formData.profileImage) {
                data.append("profileImage", formData.profileImage);
            }

            const response = await updateProfile(data);

            if (response.data.success) {
                if (response.data.user) {
                    dispatch(setUser(response.data.user));
                }

                toast.success(
                    response.data.msg || "Profile updated successfully"
                );

                setEditMode(false);
            } else {
                toast.error(response.data.msg || "Profile update failed");
            }

        } catch (error) {
            console.log("PROFILE UPDATE ERROR:", error);

            toast.error(
                error.response?.data?.msg ||
                "Unable to update profile"
            );
        } finally {
            setLoading(false);
        }
    }

    // Cancel Edit
    function handleCancel() {
        setFormData({
            name: user?.name || "",
            contactNumber: user?.contactNumber || "",
            profileImage: null
        });

        setEditMode(false);
    }

    if (!user) {
        return <p className="text-center mt-5">Loading profile...</p>;
    }

    // Profile Image URL
    const imageURL = user.profileImage
        ? user.profileImage.startsWith("http")
            ? user.profileImage
            : `http://localhost:7007/${user.profileImage}`
        : "https://placehold.co/120x120?text=User";

    return (
        <div className="container-fluid mt-4">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>My Profile</h2>

                {!editMode && (
                    <button
                        className="btn btn-primary"
                        onClick={() => {
                            setFormData({
                                name: user.name || "",
                                contactNumber: user.contactNumber || "",
                                profileImage: null
                            });

                            setEditMode(true);
                        }}
                    >
                        Edit Profile
                    </button>
                )}
            </div>

            <div className="card border-0 shadow-sm p-4">

                {/* PROFILE HEADER */}
                <div className="d-flex align-items-center gap-4 mb-4">

                    <img
                        src={imageURL}
                        alt="Profile"
                        width="120"
                        height="120"
                        className="rounded-circle border"
                        style={{ objectFit: "cover" }}
                        onError={(e) => {
                            e.target.src =
                                "https://placehold.co/120x120?text=User";
                        }}
                    />

                    <div>
                        <h4>{user.name}</h4>

                        <span className="badge bg-primary text-uppercase">
                            {user.role}
                        </span>

                        <p className="text-muted mt-2 mb-0">
                            {user.email}
                        </p>
                    </div>

                </div>

                <hr />

                {/* EDIT PROFILE FORM */}
                {editMode ? (

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label className="form-label">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Email
                            </label>

                            <input
                                type="email"
                                className="form-control"
                                value={user.email || ""}
                                disabled
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Contact Number
                            </label>

                            <input
                                type="text"
                                name="contactNumber"
                                className="form-control"
                                value={formData.contactNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Profile Image
                            </label>

                            <input
                                type="file"
                                name="profileImage"
                                className="form-control"
                                accept="image/*"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="d-flex gap-2">

                            <button
                                type="submit"
                                className="btn btn-success"
                                disabled={loading}
                            >
                                {loading
                                    ? "Updating..."
                                    : "Save Changes"}
                            </button>

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleCancel}
                                disabled={loading}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                ) : (

                    /* PROFILE DETAILS */
                    <div>

                        <div className="row mb-3">
                            <div className="col-md-3 fw-bold">
                                Full Name
                            </div>

                            <div className="col-md-9">
                                {user.name || "-"}
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-3 fw-bold">
                                Email Address
                            </div>

                            <div className="col-md-9">
                                {user.email || "-"}
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-3 fw-bold">
                                Contact Number
                            </div>

                            <div className="col-md-9">
                                {user.contactNumber || "-"}
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-3 fw-bold">
                                Role
                            </div>

                            <div className="col-md-9 text-capitalize">
                                {user.role || "-"}
                            </div>
                        </div>

                    </div>

                )}

            </div>

        </div>
    );
};

export default Profile;
