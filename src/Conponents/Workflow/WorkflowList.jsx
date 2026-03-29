import React from "react";

const WorkflowList = ({ workflows, onDelete }) => {
  if (!workflows.length) {
    return (
      <p className="text-gray-500">No workflows found.</p>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Workflows</h2>

      <div className="space-y-3">
        {workflows.map((wf) => (
          <div
            key={wf._id}
            className="flex justify-between items-center border p-3 rounded-lg"
          >
            <div>
              <p className="font-medium">
                {wf.trigger} → {wf.action}
              </p>
              <p className="text-sm text-gray-600">
                {wf.message}
              </p>
            </div>

            <button
              onClick={() => onDelete(wf._id)}
              className="text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkflowList;