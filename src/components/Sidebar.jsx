
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";

import {
    FaHome,
    FaUser,
    FaUsers,
    FaUserTie,
    FaSignOutAlt
} from "react-icons/fa";

const Sidebar = () => {
    const { user } = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const role = user?.role?.toLowerCase();

    const menuItems = [
        {
            title: "Dashboard",
            path: "/dashboard",
            icon: <FaHome />,
            roles: ["admin", "manager", "user"]
        },
        {
            title: "My Profile",
            path: "/profile",
            icon: <FaUser />,
            roles: ["admin", "manager", "user"]
        },
        {
            title: "All Users",
            path: "/users",
            icon: <FaUsers />,
            roles: ["admin", "manager"]
        },
        {
            title: "Managers",
            path: "/managers",
            icon: <FaUserTie />,
            roles: ["admin"]
        },
        {
            title: "Projects",
            path: "/projects",
            icon: <FaUsers />,
            roles: ["admin", "manager"]
        },
        {
            title: "My Projects",
            path: "/my-projects",
            icon: <FaUsers />,
            roles: ["user"]
        }
    ];

    function handleLogout() {
        dispatch(logout());
        navigate("/login");
    }

    return (
        <div
            className="bg-dark text-white d-flex flex-column p-3"
            style={{ width: "250px", minHeight: "100vh" }}
        >
            <h4 className="mb-4">Project Manager</h4>

            <div className="mb-4">
                <h6>{user?.name || "User"}</h6>
                <small className="text-info text-uppercase">
                    {role}
                </small>
            </div>

            <ul className="nav nav-pills flex-column gap-2">
                {menuItems
                    .filter((item) => item.roles.includes(role))
                    .map((item) => (
                        <li className="nav-item" key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `nav-link text-white ${
                                        isActive ? "bg-primary" : ""
                                    }`
                                }
                            >
                                <span className="me-2">
                                    {item.icon}
                                </span>
                                {item.title}
                            </NavLink>
                        </li>
                    ))}
            </ul>

            <button
                className="btn btn-outline-light mt-auto"
                onClick={handleLogout}
            >
                <FaSignOutAlt className="me-2" />
                Logout
            </button>
        </div>
    );
};

export default Sidebar;
