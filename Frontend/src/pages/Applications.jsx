import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import ApplicationSkeleton from "../components/ApplicationSkeleton";
const Applications = () => {
  const { token } = useContext(AuthContext);

  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      setError("");
      setLoading(true);
      const res = await API.get("/jobs/getmyapplications", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setApplications(res.data.applications || []);
    } catch (err) {
      setError("Failed to load applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);
 if (loading) {
  return (
    <div className="applications-list">
      {[...Array(5)].map((_, i) => (
        <ApplicationSkeleton key={i} />
      ))}
    </div>
  );
}
  if (error) return <p>{error}</p>;
  return (
    <div className="applications-container">

      <h2>My Applications</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="applications-list">
        {applications.length === 0 ? (
          <p style={{ textAlign: "center", color: "#6b7280" }}>
            You haven't applied to any jobs yet.
          </p>
        ) : (
          applications.map((app) => (
            <div key={app._id} className="application-card">

              <h3>{app.job?.title}</h3>
              <p>{app.job?.company}</p>

              <span className={`status-badge ${app.status}`}>
                {app.status}
              </span>

              <p className="date">
                Applied on: {new Date(app.createdAt).toLocaleDateString()}
              </p>

              <Link to={`/jobs/${app.job?._id}`}>
                <button>View Job</button>
              </Link>

            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default Applications;