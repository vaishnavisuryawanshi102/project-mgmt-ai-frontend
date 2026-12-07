
import { useEffect, useState } from "react";

const TaskForm = ({
    project,
    task,
    onSubmit,
    onCancel,
    saving
}) => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        startDate: "",
        endDate: "",
        priority: "medium",
        members: [],
    });
const [pdf, setPdf] = useState(null);

    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title || "",
                description: task.description || "",
                startDate: task.startDate?.slice(0, 10) || "",
                endDate: task.endDate?.slice(0, 10) || "",
                priority: task.priority || "medium",
                members: task.members?.map(member =>
                    typeof member === "string"
                        ? member
                        : member._id
                ) || []
            });
        } else {
            setFormData({
                title: "",
                description: "",
                startDate: "",
                endDate: "",
                priority: "medium",
                members: [],
                // descriptionPDF:
            });
        }

        setPdf(null);
    }, [task]);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    function handleMembers(e) {
        const selectedMembers = Array.from(
            e.target.selectedOptions,
            option => option.value
        );

        setFormData({
            ...formData,
            members: selectedMembers
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        const data = new FormData();

        data.append("title", formData.title);
        data.append("description", formData.description);
        data.append("startDate", formData.startDate);
        data.append("endDate", formData.endDate);
        data.append("priority", formData.priority);
        data.append("projectID", project._id);
        data.append("members", JSON.stringify(formData.members));

         if (pdf) {
        data.append("descriptionPDF", pdf);
    }

    console.log("Selected PDF:", pdf);

    for (let [key, value] of data.entries()) {
        console.log(key, value);
    }
        onSubmit(data);
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-3">
                <label className="form-label">Task Title</label>
                <input
                    type="text"
                    name="title"
                    className="form-control"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                    name="description"
                    className="form-control"
                    rows="3"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="form-label">Start Date</label>
                    <input
                        type="date"
                        name="startDate"
                        className="form-control"
                        value={formData.startDate}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">End Date</label>
                    <input
                        type="date"
                        name="endDate"
                        className="form-control"
                        min={formData.startDate}
                        value={formData.endDate}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label">Priority</label>
                <select
                    name="priority"
                    className="form-select"
                    value={formData.priority}
                    onChange={handleChange}
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Assign Project Members
                </label>

                <select
                    className="form-select"
                    multiple
                    value={formData.members}
                    onChange={handleMembers}
                    style={{ minHeight: "120px" }}
                >
                    {project.members?.map(member => (
                        <option key={member._id} value={member._id}>
                            {member.name} - {member.email}
                        </option>
                    ))}
                </select>

                <small className="text-muted">
                    Hold Ctrl or Command to select multiple members.
                </small>
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Description PDF (optional)
                </label>

                <input
                    type="file"
                    className="form-control"
                    // name="descriptionPDF"
                     accept=".pdf,application/pdf"
                     onChange={(e) => {
        setPdf(e.target.files[0] || null);
    }}
                />

                {task?.descriptionPDF && (
                    <small className="d-block mt-2">
                        Existing PDF is attached. Select a new PDF to replace it.
                    </small>
                )}
            </div>

            <div className="d-flex gap-2">
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={saving}
                >
                    {saving
                        ? "Saving..."
                        : task
                            ? "Update Task"
                            : "Create Task"}
                </button>

                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={onCancel}
                >
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default TaskForm;