import { useSelector } from "react-redux";

const Dashboard = () => {
    const { user } = useSelector((state) => state.auth);

    return (
        <div className="container-fluid w-100 p-0">

            <div className="mb-4">
                <h2>Dashboard</h2>

                <p className="text-muted">
                    Welcome back, {user?.name}!
                </p>
            </div>

            <div className="row g-4 mt-3">

                <div className="col-12 col-md-4">
                    <div className="card shadow-sm border-0 p-4 h-100">
                        <h5>Total Projects</h5>
                        <h2>0</h2>
                    </div>
                </div>

                <div className="col-12 col-md-4">
                    <div className="card shadow-sm border-0 p-4 h-100">
                        <h5>Pending Tasks</h5>
                        <h2>0</h2>
                    </div>
                </div>

                <div className="col-12 col-md-4">
                    <div className="card shadow-sm border-0 p-4 h-100">
                        <h5>Completed Tasks</h5>
                        <h2>0</h2>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;