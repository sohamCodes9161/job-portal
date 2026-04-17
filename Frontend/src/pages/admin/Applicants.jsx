import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";

const Applicants = () => {
  const { id } = useParams();
  const { token } = useContext(AuthContext);

  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplicants = async () => {
    try {
      const res = await API.get(`/jobs/${id}/applicants`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Applicants:", res.data);

      setApplicants(res.data.applications || []);
    } catch (err) {
      console.log(err.response);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  if (loading) return <p>Loading applicants...</p>;

  return (
    <div className="applications-container">
      <h2>Applicants</h2>

      {applicants.length === 0 ? (
        <p>No applicants yet</p>
      ) : (
        applicants.map((app) => (
          <div key={app._id} className="application-card">
            <h3>{app.user?.name}</h3>
            <p>{app.user?.email}</p>
            <p>Status: {app.status}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Applicants;