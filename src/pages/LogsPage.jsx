import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

const LogsPage = () => {
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    try {
      const res = await axiosInstance.get("/logs");
      setLogs(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="min-h-screen bg-black text-gray-300 p-4 font-mono text-sm">
      
      {/* Header */}
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-white">Logs</h2>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-5 px-3 py-2 text-xs text-gray-500 border-b border-gray-800">
        <span>Time</span>
        <span>Status</span>
        <span>Trigger</span>
        <span>Action</span>
        <span>Message</span>
      </div>

      {/* Logs */}
      <div className="space-y-0.5">
        {logs.map((log) => {
          const isError = log.status !== "success";

          return (
            <div
              key={log._id}
              className={`grid grid-cols-5 px-3 py-2 rounded ${
                isError
                  ? "bg-red-900/30 hover:bg-red-900/50"
                  : "bg-gray-900 hover:bg-gray-800"
              }`}
            >
              {/* Time */}
              <span className="text-gray-400 text-xs">
                {new Date(log.createdAt).toLocaleTimeString()}
              </span>

              {/* Status */}
              <span
                className={`text-xs font-semibold ${
                  isError ? "text-red-400" : "text-green-400"
                }`}
              >
                {log.status === "success" ? "200" : "500"}
              </span>

              {/* Trigger */}
              <span className="text-blue-400">
                {log.workflowId?.trigger || "SYSTEM"}
              </span>

              {/* Action */}
              <span className="text-gray-400">
                {log.workflowId?.action || "-"}
              </span>

              {/* Message */}
              <span className="truncate text-gray-200">
                {log.output}
              </span>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      {logs.length === 0 && (
        <p className="text-center text-gray-500 mt-6">
          No logs found
        </p>
      )}
    </div>
  );
};

export default LogsPage;