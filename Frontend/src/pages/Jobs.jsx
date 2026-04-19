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
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);


  // fetch jobs
  const fetchJobs = async () => {
    try {
      setLoading(true);

      const res = await API.get(
        `/jobs?search=${search}&page=${page}&limit=5`
      );

      setJobs(res.data.jobs || []);
      setTotalPages(res.data.totalPages || 1);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  // load on page open
  useEffect(() => {
    fetchJobs();
  }, [page, search]);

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
          onChange={(e) => {
            setPage(1); // reset page
            setSearch(e.target.value);
          }}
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

      <div className="pagination">

        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span>Page {page} of {totalPages}</span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>

      </div>
    </div>
  );
};

export default Jobs;