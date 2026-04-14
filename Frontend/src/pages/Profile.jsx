import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="profile-container">

      <h2>My Profile</h2>

      <div className="profile-card">

        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {user?.role}</p>

      </div>

      <div className="resume-section">
        <h3>Resume</h3>

        <input type="file" />
        <button>Upload Resume</button>
      </div>

    </div>
  );
};

export default Profile;