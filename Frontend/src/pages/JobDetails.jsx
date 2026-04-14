import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

const JobDetails = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [error, setError] = useState("");

  const fetchJob = async () => {
    try {
      setError("");

      const res = await API.get(`/jobs/${id}`);
      setJob(res.data.job);
    } catch (err) {
      setError("Failed to load job details");
    }
  };

  useEffect(() => {
    fetchJob();
  }, [id]);

  if (error) return <p style={{ color: "red" }}>{error}</p>;

  if (!job) return <p>Loading...</p>;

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

        <button className="apply-btn">Apply Now</button>

      </div>
    </div>
  );
};

export default JobDetails;