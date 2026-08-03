import React from "react";
import "../style/home.scss";

const Home = () => {
  return (
    <main className="home">
      <section className="interview-shell">
        <header className="hero-header">
          <h1>Create Your Custom Interview Plan</h1>
          <p>
            Let our AI analyze the job requirements and your unique profile to build a
            winning strategy.
          </p>
        </header>

        <div className="form-grid">
          <div className="job-panel panel-card">
            <div className="panel-title-row">
              <span className="icon">✦</span>
              <span>Target Job Description</span>
              <span className="required-badge">Required</span>
            </div>

            <textarea
              name="jobDescription"
              id="jobDescription"
              placeholder="Paste the full job description here..."
            ></textarea>

            <div className="char-counter">0 / 5000 chars</div>
          </div>

          <div className="profile-panel">
            <div className="panel-card profile-card">
              <div className="panel-title-row compact-title">
                <span>Your Profile</span>
                <div className="profile-tags">
                  <span>Upload Resume</span>
                  <span>Best Results</span>
                </div>
              </div>

              <label className="upload-label" htmlFor="resume">
                <div className="upload-box">
                  <div className="upload-arrow">↑</div>
                  <div className="upload-copy">
                    <span>Click to upload or drag &amp; drop</span>
                    <small>PDF or DOCX (Max 5MB)</small>
                  </div>
                </div>
                <input hidden type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" />
              </label>

              <div className="divider">OR</div>

              <div className="self-description-box">
                <label htmlFor="selfDescription">Quick Self-Description</label>
                <textarea
                  name="selfDescription"
                  id="selfDescription"
                  placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                ></textarea>
              </div>

              <div className="info-banner">
                <span className="dot" />
                <span>
                  Either a Resume or a Self Description is required to generate a
                  personalized plan.
                </span>
              </div>
            </div>

            <button className="cta-button" type="button">
              <span className="spark">✦</span>
              Generate My Interview Strategy
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
