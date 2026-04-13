const Jobs = () => {
  return (
    <div className="jobs-container">

      {/* Header */}
      <div className="jobs-header">
        <h2>Find Your Dream Job</h2>
        <p>Browse through latest opportunities</p>
      </div>

      {/* Search */}
      <div className="jobs-search">
        <input type="text" placeholder="Search jobs..." />
      </div>

      {/* Jobs Grid */}
      <div className="jobs-grid">
        
        {/* Job Card (dummy for now) */}
        <div className="job-card">
          <h3>Frontend Developer</h3>
          <p>Google</p>
          <p>Bangalore</p>
          <button>View Details</button>
        </div>

      </div>

    </div>
  );
};

export default Jobs;