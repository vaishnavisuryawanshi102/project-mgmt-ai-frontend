
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

import {
  getTasksByProject,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus
} from "../API/taskAPI";

import TaskForm from "./TaskForm";

const ProjectTasks = ({ project }) => {
  const { user } = useSelector((state) => state.auth);

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // FETCH TASKS
  const fetchTasks = async () => {
    try {
      setLoading(true);

      const res = await getTasksByProject(project._id);

      setTasks(res.data.tasks || []);
    } catch (error) {
      console.log("FETCH TASK ERROR:", error);
      toast.error(
        error.response?.data?.msg || "Failed to fetch project tasks"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (project?._id) {
      fetchTasks();
    }
  }, [project?._id]);

  // USER PERMISSIONS
  const currentUserID = user?._id || user?.id;

  const projectCreatorID =
    project?.createdBy?._id || project?.createdBy;

  const isAdmin = user?.role === "admin";
  const isManager = user?.role === "manager";

  const isProjectCreator =
    String(projectCreatorID) === String(currentUserID);

  const canCreateTask =
    isAdmin || isManager || isProjectCreator;

  // ADD / UPDATE TASK
  const handleTaskSubmit = async (formData) => {
    try {
      setSaving(true);

      if (editingTask) {
        await updateTask(editingTask._id, formData);
        toast.success("Task updated successfully");
      } else {
        await createTask(formData);
        toast.success("Task created successfully");
      }

      setShowTaskForm(false);
      setEditingTask(null);

      await fetchTasks();
    } catch (error) {
      console.log("SAVE TASK ERROR:", error);

      toast.error(
        error.response?.data?.msg ||
        error.response?.data?.message ||
        error.message ||
        "Failed to save task"
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE TASK
  const handleDeleteTask = async (taskID) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTask(taskID);

      toast.success("Task deleted successfully");

      await fetchTasks();
    } catch (error) {
      console.log("DELETE TASK ERROR:", error);
      toast.error(
        error.response?.data?.msg || "Failed to delete task"
      );
    }
  };

  // UPDATE TASK STATUS
  const handleStatusChange = async (taskID, status) => {
    try {
      await updateTaskStatus(taskID, status);

      toast.success("Task status updated");

      await fetchTasks();
    } catch (error) {
      console.log("STATUS UPDATE ERROR:", error);
      toast.error(
        error.response?.data?.msg || "Failed to update status"
      );
    }
  };

  // EDIT TASK
  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  // CLOSE FORM
  const handleCloseForm = () => {
    setShowTaskForm(false);
    setEditingTask(null);
  };

  return (
    <div className="container-fluid mt-4">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Project Tasks</h4>

        {canCreateTask && (
          <button
            className="btn btn-primary"
            onClick={() => {
              setEditingTask(null);
              setShowTaskForm(true);
            }}
          >
            + Add Task
          </button>
        )}
      </div>

      {/* TASK FORM */}
      {showTaskForm && (
        <TaskForm
          project={project}
          task={editingTask}
          onSubmit={handleTaskSubmit}
          onCancel={handleCloseForm}
          saving={saving}
        />
      )}

      {/* TASK LIST */}
      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <div className="alert alert-info">
          No tasks available for this project.
        </div>
      ) : (
        <div className="row">

          {tasks.map((task) => (
            <div className="col-md-6 col-lg-4 mb-3" key={task._id}>
              <div className="card h-100 shadow-sm">

                <div className="card-body">

                  <h5 className="card-title">
                    {task.title}
                  </h5>

                  <p className="card-text">
                    {task.description}
                  </p>

                  <p>
                    <strong>Priority:</strong>{" "}
                    <span className="badge bg-warning text-dark">
                      {task.priority}
                    </span>
                  </p>

                  <p>
                    <strong>Status:</strong>
                    <select
                      className="form-select mt-1"
                      value={task.status}
                      onChange={(e) =>
                        handleStatusChange(task._id, e.target.value)
                      }
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </p>

                  <p>
                    <strong>Start Date:</strong>{" "}
                    {task.startDate
                      ? new Date(task.startDate).toLocaleDateString()
                      : "-"}
                  </p>

                  <p>
                    <strong>End Date:</strong>{" "}
                    {task.endDate
                      ? new Date(task.endDate).toLocaleDateString()
                      : "-"}
                  </p>

                  {/* PDF */}
                  {task.descriptionPDF && (
                    <p>
                      <a
                        href={
                          task.descriptionPDF.startsWith("http")
                            ? task.descriptionPDF
                            : `http://localhost:7007/${task.descriptionPDF}`
                        }
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Task PDF
                      </a>
                    </p>
                  )}

                  {/* MEMBERS */}
                  <div>
                    <strong>Assigned Members:</strong>

                    {task.members?.length > 0 ? (
                      <ul>
                        {task.members.map((member) => (
                          <li key={member._id}>
                            {member.name || member.email}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>No members assigned</p>
                    )}
                  </div>

                  <div className="d-flex gap-2 mt-3">

                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => handleEditTask(task)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDeleteTask(task._id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>
              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
};

export default ProjectTasks;
