import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { registerUser } from "../API/userAPI";

const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        contactNumber: "",
        profileImage: null
    });

    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        const { name, value, files } = e.target;

        setFormData({
            ...formData,
            [name]: files ? files[0] : value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setLoading(true);

            const data = new FormData();

            data.append("name", formData.name);
            data.append("email", formData.email);
            data.append("password", formData.password);
            data.append("contactNumber", formData.contactNumber);

            if (formData.profileImage) {
                data.append("profileImage", formData.profileImage);
            }

            const response = await registerUser(data);

            if (response.data.success) {
                toast.success(response.data.msg);
                navigate("/login");
            } else {
                toast.error(response.data.msg || response.data.masg);
            }
        } catch (error) {
            toast.error(
                error.response?.data?.msg || "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="container min-vh-100 d-flex justify-content-center align-items-center">
            <div className="card shadow border-0 p-4" style={{ width: "450px" }}>
                <h3 className="text-center mb-4">Create Account</h3>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Full Name</label>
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
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            name="password"
                            className="form-control"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Contact Number</label>
                        <input
                            type="tel"
                            name="contactNumber"
                            className="form-control"
                            value={formData.contactNumber}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Profile Image</label>
                        <input
                            type="file"
                            name="profileImage"
                            className="form-control"
                            accept="image/*"
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        className="btn btn-primary w-100"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Registering..." : "Register"}
                    </button>
                </form>

                <p className="text-center mt-3 mb-0">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;