import { useEffect, useState, useContext } from "react";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";

const AdminJobs = () => {
  const { token } = useContext(AuthContext);

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const fetchJobs = async () => {
    try {
      setLoading(true);

      console.log("Fetching jobs...");

      const res = await API.get("/jobs/my-jobs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(res.data);

      setJobs(res.data.jobs || []);
    } catch (err) {
      console.log(err.response);
      setMessage("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // delete job
  const handleDelete = async (id) => {
    try {
      await API.delete(`/jobs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // remove from UI instantly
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

              <button className="delete-btn" onClick={() => handleDelete(job._id)}>
                Delete
              </button>

            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminJobs;