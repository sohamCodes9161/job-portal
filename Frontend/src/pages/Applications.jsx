import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Applications = () => {
  const { token } = useContext(AuthContext);

  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");

  const fetchApplications = async () => {
    try {
      setError("");

      const res = await API.get("/jobs/getmyapplications", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setApplications(res.data.applications || []);
    } catch (err) {
      setError("Failed to load applications");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div className="applications-container">

      <h2>My Applications</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="applications-list">
        {applications.length === 0 ? (
          <p>No applications yet</p>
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