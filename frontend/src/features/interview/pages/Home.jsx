import React, { useState, useRef } from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from "react-router"

const Home = () => {

  const { loading, generateReport, reports } = useInterview();
  const [jobDescription, setJobDescription] = useState("")
  const [selfDescription, setSelfDescription] = useState("")
  const resumeInputRef = useRef()

  const navigate = useNavigate();

  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current.files[0]
    const data = await generateReport({jobDescription, selfDescription, resumeFile})
    navigate(`/interview/${data._id}`);
  }

  if(loading){
    return(
      <main className="loading-screen">
        <h1>Loading your interview plan...</h1>
      </main>
    )
  }

  // console.log(reports);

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
            onChange={(e) => {setJobDescription(e.target.value)}}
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
                <input ref={resumeInputRef} hidden type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" />
              </label>

              <div className="divider">OR</div>

              <div className="self-description-box">
                <label htmlFor="selfDescription">Quick Self-Description</label>
                <textarea
                  onChange={(e) => {setSelfDescription(e.target.value)}}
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

            <button 
            onClick={handleGenerateReport} 
            className="cta-button" type="button">
              <span className="spark">✦</span>
              Generate My Interview Strategy
            </button>
          </div>
        </div>

        
      
      </section>

      {/* Recent reports list */}
      {reports.length > 0 && (
                <section className='recent-reports'>
                    <h2>My Recent Interview Plans</h2>
                    <ul className='reports-list'>
                        {reports.map(report => (
                            <li key={report._id} className='report-item' onClick={() => navigate(`/interview/${report._id}`)}>
                                <h3>{report.title || 'Untitled Position'}</h3>
                                <p className='report-meta'>Generated on {new Date(report.createdAt).toLocaleDateString()}</p>
                                <p className={`match-score ${report.matchScore >= 80 ? 'score--high' : report.matchScore >= 60 ? 'score--mid' : 'score--low'}`}>Match Score: {report.matchScore}%</p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
    </main>
  );
};

export default Home;
