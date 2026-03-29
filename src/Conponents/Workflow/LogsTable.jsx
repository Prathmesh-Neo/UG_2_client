import React, { useEffect, useState } from "react";
import API from "../services/api";

const LogsPage = () => {
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    const res = await API.get("/logs");
    setLogs(res.data.data);
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div>
      <h2>Execution Logs</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Workflow</th>
            <th>Status</th>
            <th>Output</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((log) => (
            <tr key={log._id}>
              <td>{log.workflowId?.trigger}</td>
              <td>{log.status}</td>
              <td>{log.output}</td>
              <td>{new Date(log.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LogsPage;