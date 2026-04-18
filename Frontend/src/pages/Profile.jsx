import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

const Profile = () => {
  const { token, user, setUser } = useContext(AuthContext);

  const [userData, setUserData] = useState(null);
  const [form, setForm] = useState({ name: "", email: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch profile
  const fetchProfile = async () => {
    try {
      const res = await API.get("/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUserData(res.data.user);
    } catch (err) {
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchProfile();
  }, [token]);

  // 🔹 Sync form with userData
  useEffect(() => {
    if (userData) {
      setForm({
        name: userData.name,
        email: userData.email,
      });
    }
  }, [userData]);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 Save changes
  const handleSave = async () => {
    try {
      const res = await API.put(`/users/${userData.id}`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Profile updated");

      setUserData(res.data.user);   // update local
      setUser(res.data.user);       // update global context
      setIsEditing(false);
    } catch (err) {
      console.log(err.response);
      toast.error("Update failed");
    }
  };

  // 🔹 Cancel edit
  const handleCancel = () => {
    setForm({
      name: userData.name,
      email: userData.email,
    });
    setIsEditing(false);
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className="profile-container">
      <h2>My Profile</h2>

      <div className="profile-card">

        {/* Name */}
        <div className="form-group">
          <label>Name</label>
          {isEditing ? (
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          ) : (
            <p>{userData.name}</p>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label>Email</label>
          {isEditing ? (
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          ) : (
            <p>{userData.email}</p>
          )}
        </div>

        {/* Role */}
        <p><strong>Role:</strong> {userData.role}</p>

        {/* Resume */}
        <div className="resume-section">
          <h4>Resume</h4>

          {userData?.resume?.url ? (
            <a
              href={`https://docs.google.com/gview?url=${userData.resume.url}&embedded=true`}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-btn"
            >
              View Resume
            </a>
          ) : (
            <p>No resume uploaded</p>
          )}
        </div>

        {/* 🔥 Actions */}
        <div className="profile-actions">
          {!isEditing ? (
            <button onClick={() => setIsEditing(true)}>
              Edit Profile
            </button>
          ) : (
            <>
              <button onClick={handleSave}>Save</button>
              <button onClick={handleCancel} className="cancel-btn">
                Cancel
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
};

export default Profile;