import React, { useEffect, useState } from "react";
import WorkflowForm from "../Conponents/Workflow/WorkflowForm";
import WorkflowList from "../Conponents/Workflow/WorkflowList";
import axiosInstance from '../api/axiosInstance'
import { toast } from 'react-toastify';
const WorkflowPage = () => {
    const [workflows, setWorkflows] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchWorkflows = async () => {
        try {
            setLoading(true);
            const res = await axiosInstance.get("/workflows");
            setWorkflows(res.data.data || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWorkflows();
    }, []);

    const createWorkflow = async (data) => {
        try {
            await axiosInstance.post("/workflows", data);
            fetchWorkflows();
        } catch (err) {
            toast.error(err.response?.data?.message || "Error creating workflow")
        }
    };
    const deleteWorkflow = async (id) => {
        try {
            await axiosInstance.delete(`/workflows/${id}`);
            fetchWorkflows();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-6 max-w-3xl mx-auto space-y-1">
            {loading ? (
                <p className="text-center">Loading...</p>
            ) : (
                <WorkflowList
                    workflows={workflows}
                    onDelete={deleteWorkflow}
                />
            )}
            <WorkflowForm onCreate={createWorkflow} />
        </div>
    );
};

export default WorkflowPage;