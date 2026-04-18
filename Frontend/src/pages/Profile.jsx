import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

const Profile = () => {
  const { token } = useContext(AuthContext);

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    // ✅ validation
    if (selectedFile.type !== "application/pdf") {
      toast.error("Only PDF allowed");
      return;
    }

    if (selectedFile.size > 2 * 1024 * 1024) {
      toast.error("File must be less than 2MB");
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select a file");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("resume", file);

      await API.post("/users/upload-resume", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Resume uploaded");

      fetchProfile(); // 🔥 refresh data
    } catch (err) {
      console.log(err.response);
      toast.error("Upload failed");
    }
  };

  const fetchProfile = async () => {
    try {
      const res = await API.get("/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUserData(res.data.user);
    } catch (err) {
      console.log(err.response);
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchProfile();
  }, [token]);

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className="profile-container">
      <h2>My Profile</h2>

      <div className="profile-card">
        <p><strong>Name:</strong> {userData?.name}</p>
        <p><strong>Email:</strong> {userData?.email}</p>
        <p><strong>Role:</strong> {userData?.role}</p>

        {/* Resume */}
        <div className="resume-section">
          <h4>Resume</h4>
          <div className="upload-section">
            <input type="file" onChange={handleFileChange} />
            <button onClick={handleUpload}>Upload Resume</button>
          </div>
          {userData?.resume?.url ? (
            <a
              href={`https://docs.google.com/gview?url=${userData.resume.url}&embedded=true`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
            </a>
          ) : (
            <p>No resume uploaded</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;