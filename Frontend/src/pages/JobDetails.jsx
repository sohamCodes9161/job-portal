import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import JobDetailsSkeleton from "../components/JobDetailsSkeleton";
const JobDetails = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [error, setError] = useState("");
  const { user, token } = useContext(AuthContext);
  const [applied, setApplied] = useState(false);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  const handleApply = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      const res = await API.post(
        `/jobs/${id}/apply`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setApplied(true);
      setMessage("Applied successfully!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Application failed");
    }
  };

  const fetchJob = async () => {
    try {
      setError("");
      setLoading(true);
      const res = await API.get(`/jobs/${id}`);
      setJob(res.data.job);
    } catch (err) {
      setError("Failed to load job details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJob();
  }, [id]);
  if (loading) return <JobDetailsSkeleton />;
  if (error) return <p>{error}</p>;

  return (
    <div className="job-details-container">
      <div className="job-details-card">

        <h2>{job.title}</h2>
        <p className="job-meta">
          {job.company} • {job.location}
        </p>

        <div className="job-section">
          <h4>Description</h4>
          <p>{job.description}</p>
        </div>

        <div className="job-section">
          <h4>Requirements</h4>
          <p>{job.requirements}</p>
        </div>

        <div className="job-section">
          <h4>Salary</h4>
          <p>{job.salary || "Not specified"}</p>
        </div>

        <button
          className="apply-btn"
          onClick={handleApply}
          disabled={applied}
        >
          {applied ? "Applied" : "Apply Now"}
        </button>

        {message && <p style={{ marginTop: "10px" }}>{message}</p>}

      </div>
    </div>
  );
};

export default JobDetails;