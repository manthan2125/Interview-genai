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
  const { report, getReportById, loading } = useInterview();
  const {interviewId} = useParams();

  useEffect(() => {
    if(interviewId){
        getReportById(interviewId)
    }
  }, [interviewId])


  const renderQuestionPanel = () => {
    const questions =
      activeTab === "technical"
        ? report.technicalQuestions
        : report.behavioralQuestions;

    return (
      <div className="question-panel">
        <div className="panel-header">
          {activeTab === "technical" ? "Technical Questions" : "Behavioral Questions"}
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

  if(loading || !report){
    return (
        <main className="loading-screen">
            <h1>Loading your interview plan...</h1>
        </main>
    )
  }

  return (
    <main className="interview-page">
      <section className="interview-layout">
        <aside className="interview-sidebar">
          <button
            type="button"
            className={`nav-item ${activeTab === "technical" ? "active" : ""}`}
            onClick={() => setActiveTab("technical")}
          >
            Technical questions
          </button>
          <button
            type="button"
            className={`nav-item ${activeTab === "behavioral" ? "active" : ""}`}
            onClick={() => setActiveTab("behavioral")}
          >
            Behavioral questions
          </button>
          <button
            type="button"
            className={`nav-item ${activeTab === "roadmap" ? "active" : ""}`}
            onClick={() => setActiveTab("roadmap")}
          >
            Road Map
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
