import React, { useState, useEffect } from "react";
import "../style/interview.scss";
import { useInterview } from "../hooks/useInterview";
import { useNavigate, useParams } from "react-router";

//  Mock Data----------------------------------

const skillClass = (severity) => {
  if (severity === "High") return "high";
  if (severity === "Medium") return "medium";
  return "low";
};

// Main Component --------------------------------
const Interview = () => {
  const [activeTab, setActiveTab] = useState("technical");
  const { report, getReportById, loading, getResumePdf } = useInterview();
  const { interviewId } = useParams();

  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    }
  }, [interviewId]);

  const renderQuestionPanel = () => {
    const questions =
      activeTab === "technical"
        ? report.technicalQuestions
        : report.behavioralQuestions;

    return (
      <div className="question-panel">
        <div className="panel-header">
          {activeTab === "technical"
            ? "Technical Questions"
            : "Behavioral Questions"}
        </div>
        <div className="question-list">
          {questions.map((item, index) => (
            <details className="question-card" key={index} open={index === 0}>
              <summary>{item.question}</summary>
              <div className="accordion-content">
                <p>
                  <strong>Intention:</strong> {item.intention}
                </p>
                <p>
                  <strong>Answer:</strong> {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    );
  };

  if (loading || !report) {
    return (
      <main className="loading-screen">
        <h1>Loading your interview plan...</h1>
      </main>
    );
  }

  return (
    <main className="interview-page">
      <section className="interview-layout">
        <aside className="interview-sidebar">
          <div className="interview-side-top">
            <button type="button"  className={`nav-item ${activeTab === "technical" ? "active" : ""}`} onClick={() => setActiveTab("technical")}>
              Technical questions
            </button>
            <button type="button" className={`nav-item ${activeTab === "behavioral" ? "active" : ""}`} onClick={() => setActiveTab("behavioral")}>
              Behavioral questions
            </button>
            <button type="button" className={`nav-item ${activeTab === "roadmap" ? "active" : ""}`} onClick={() => setActiveTab("roadmap")}>
              Road Map
            </button>
          </div>

          <button 
          onClick={() => {getResumePdf(interviewId)}}
          className="btn primary-btn">
            <svg height={"0.8rem"} style={{ marginRight: "0.8rem" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z"></path>
            </svg>
            Download Resume
          </button>
        </aside>

        <section className="interview-main">
          <div className="overview-bar">
            <div className="summary-copy">
              <span className="eyebrow">Interview Analysis</span>
              <h1>Candidate Performance Overview</h1>
            </div>
            <div className="match-score">{report.matchScore}%</div>
          </div>

          <div className="content-grid">
            {activeTab === "roadmap" ? (
              <div className="question-panel roadmap-panel-full">
                <div className="panel-header">Preparation Plan</div>
                <div className="roadmap-stack">
                  {report.preparationPlan.map((plan) => (
                    <div className="roadmap-card" key={plan.day}>
                      <span className="roadmap-day">Day {plan.day}</span>
                      <h3>{plan.focus}</h3>
                      <ul>
                        {plan.tasks.map((task, idx) => (
                          <li key={idx}>{task}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              renderQuestionPanel()
            )}

            <aside className="side-panel">
              <div className="mini-panel">
                <h3>Skill Gaps</h3>
                <div className="skill-list">
                  {report.skillGaps.map((item, index) => (
                    <div className="skill-tag-wrap" key={index}>
                      <span className={`severity ${skillClass(item.severity)}`}>
                        {item.severity}
                      </span>
                      <span>{item.skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mini-panel roadmap-panel">
                <h3>Preparation Plan</h3>
                <ul className="roadmap-list">
                  {report.preparationPlan.map((plan) => (
                    <li key={plan.day}>
                      <span>Day {plan.day}</span>
                      <strong>{plan.focus}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </section>
    </main>
  );
};

export default Interview;
