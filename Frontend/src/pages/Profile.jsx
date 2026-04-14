import { useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { user } = useContext(AuthContext);

  const { token } = useContext(AuthContext);

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    // validate type
    if (selectedFile.type !== "application/pdf") {
      setMessage("Only PDF files are allowed");
      return;
    }

    // validate size (2MB)
    if (selectedFile.size > 2 * 1024 * 1024) {
      setMessage("File size must be less than 2MB");
      return;
    }

    setFile(selectedFile);
    setMessage("");
  };

  const handleUplode = async () => {
    if (!file) {
      setMessage("Please select a file");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const res = await API.post("/users/upload-resume", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage("Resume uploaded successfully!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Upload failed");
    }
  };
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

        <input type="file" onChange={handleFileChange} />
        <button onClick={handleUplode} disabled={!file}>Upload Resume</button>

        {message && <p>{message}</p>}
      </div>

    </div>
  );
};

export default Profile;