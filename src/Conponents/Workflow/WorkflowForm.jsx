import React, { useState } from "react";

const WorkflowForm = ({ onCreate }) => {
  const [form, setForm] = useState({
    trigger: "",
    action: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.trigger || !form.action) return;

    onCreate(form);
    setForm({ trigger: "", action: "", message: "" });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-6">
      <h2 className="text-xl font-semibold mb-4">Create Workflow</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Trigger */}
        <select
          className="w-full p-2 border rounded-lg"
          value={form.trigger}
          onChange={(e) =>
            setForm({ ...form, trigger: e.target.value })
          }
        >
          <option value="">Select Trigger</option>
          <option value="task_created">Task Created</option>
          <option value="task_updated">Task Updated</option>
          <option value="task_closed">Task Closed</option>
          <option value="task_deleted">Task Deleted</option>
        </select>

        {/* Action */}
        <select
          className="w-full p-2 border rounded-lg"
          value={form.action}
          onChange={(e) =>
            setForm({ ...form, action: e.target.value })
          }
        >
          <option value="">Select Action</option>
          <option value="log_message">Log Message</option>
          <option value="save_to_db">Save to DB</option>
        </select>

        {/* Message */}
        <input
          type="text"
          placeholder="Enter message"
          className="w-full p-2 border rounded-lg"
          value={form.message}
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Create Workflow
        </button>
      </form>
    </div>
  );
};

export default WorkflowForm;