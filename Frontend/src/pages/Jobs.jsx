import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import JobCardSkeleton from "../components/JobCardSkeleton";

const Jobs = () => {

  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // fetch jobs
  const fetchJobs = async (query = "") => {
    try {
      setError("");
      setLoading(true);

      const res = await API.get(`/jobs?search=${query}`);
      setJobs(res.data.jobs || []);
    } catch (err) {
      setError("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  // load on page open
  useEffect(() => {
    fetchJobs();
  }, []);

if (loading) {
  return (
    <div className="jobs-grid">
      {[...Array(6)].map((_, i) => (
        <JobCardSkeleton key={i} />
      ))}
    </div>
  );
}
  if (error) return <p>{error}</p>;


  return (
    <div className="jobs-container">

      <div className="jobs-header">
        <h2>Find Your Dream Job</h2>
        <p>Browse latest opportunities</p>
      </div>

      {/* Search */}
      <div className="jobs-search">
        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          onClick={() => {
            console.log("Searching:", search);
            fetchJobs(search);
          }}
        >
          Search
        </button>
      </div>

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Jobs */}
      <div className="jobs-grid">
        {jobs.length === 0 ? (
          <p>No jobs found</p>
        ) : (
          jobs.map((job) => (
            <div key={job._id} className="job-card">
              <h3>{job.title}</h3>
              <p>{job.company}</p>
              <p>{job.location}</p>

              <Link to={`/jobs/${job._id}`}>
                <button>View Details</button>
              </Link>

            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default Jobs;