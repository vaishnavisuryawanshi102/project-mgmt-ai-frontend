
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import { loginUser } from "../API/userAPI";
import { setToken } from "../redux/authSlice";

const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (loading) return;

        try {
            setLoading(true);

            const response = await loginUser({
                email: formData.email.trim().toLowerCase(),
                password: formData.password
            });

            console.log("LOGIN RESPONSE:", response.data);

            if (response.data.success && response.data.token) {

                dispatch(setToken(response.data.token));

                toast.success("Login Successful");

                navigate("/dashboard", { replace: true });

            } else {
                toast.error(response.data.msg || "Login Failed");
            }

        } catch (error) {

            console.log("========== LOGIN ERROR ==========");
            console.log("ERROR:", error);
            console.log("STATUS:", error.response?.status);
            console.log("DATA:", error.response?.data);
            console.log("MESSAGE:", error.message);
            console.log("=================================");

            toast.error(
                error.response?.data?.msg ||
                error.message ||
                "Login Failed"
            );

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="container min-vh-100 d-flex justify-content-center align-items-center">

            <div className="card shadow border-0 p-4"
                style={{ width: "400px" }}>

                <h3 className="text-center mb-4">Login</h3>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Email</label>

                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Enter email"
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
                            placeholder="Enter password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="text-center mt-3 mb-0">
                    Don't have an account?
                    {" "}
                    <Link to="/register">Register</Link>
                </p>

            </div>
        </div>
    );
};

export default Login;
