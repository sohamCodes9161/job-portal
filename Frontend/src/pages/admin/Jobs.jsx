import { useEffect, useState, useContext } from "react";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AdminJobs = () => {
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);

      const res = await API.get("/jobs/my-jobs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs(res.data.jobs || []);
    } catch (err) {
      console.log(err.response);
      setMessage("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchJobs(); // ✅ important fix
  }, [token]);

  // delete job
  const handleDelete = async (id) => {
    try {
      await API.delete(`/jobs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs((prev) => prev.filter((job) => job._id !== id));
    } catch (err) {
      console.log(err.response);
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  if (loading) return <p>Loading jobs...</p>;

  return (
    <div className="applications-container">
      <h2>Manage Jobs</h2>

      {message && <p>{message}</p>}

      <div className="applications-list">
        {jobs.length === 0 ? (
          <p>No jobs available</p>
        ) : (
          jobs.map((job) => (
            <div key={job._id} className="application-card">
              <h3>{job.title}</h3>
              <p>{job.company}</p>
              <p>{job.location}</p>

              <button
                onClick={() =>
                  navigate(`/admin/jobs/${job._id}/applicants`)
                }
              >
                View Applicants
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(job._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div> {/* ✅ FIX: missing closing div */}
    </div>
  );
};

export default AdminJobs;