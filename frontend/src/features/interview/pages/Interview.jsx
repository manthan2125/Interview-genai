import React, { useState } from "react";
import "../style/interview.scss";

const report = {
  matchScore: 85,
  technicalQuestions: [
    {
      question:
        "Can you explain how you would implement JWT-based authentication in a MERN stack application?",
      intention:
        "To assess the candidate's understanding of security, session management, and the flow of tokens between frontend and backend.",
      answer:
        "The process involves: 1. User submits credentials. 2. Backend validates against MongoDB. 3. If valid, the server signs a JWT using a secret key. 4. The token is sent to the client (often in an HttpOnly cookie or Authorization header). 5. Subsequent requests include this token. 6. Backend uses middleware to verify the token signature and expiration before granting access. Key point: Mention storing secrets in environment variables and using HttpOnly cookies to prevent XSS."
    },
    {
      question:
        "How do you optimize a React component that is re-rendering too frequently?",
      intention:
        "To test the candidate's practical experience with React performance optimization techniques.",
      answer:
        "I would use React DevTools to identify the source of re-renders. Solutions include: 1. Using React.memo for component memoization. 2. Applying useMemo or useCallback hooks to cache values or functions. 3. Moving state as close to where it is used as possible. 4. Avoiding anonymous functions in props. Common mistake: Premature optimization without profiling."
    },
    {
      question:
        "Explain the difference between SQL and NoSQL databases, and why you chose MongoDB for your projects.",
      intention:
        "To gauge the candidate's architectural decision-making skills and database knowledge.",
      answer:
        "SQL databases are relational and structured (tables), while NoSQL (like MongoDB) is non-relational and document-based. I chose MongoDB for my MERN projects because of its schema flexibility and ability to store nested JSON-like documents, which maps naturally to JavaScript objects in the application layer, allowing for faster development iteration."
    }
  ],
  behavioralQuestions: [
    {
      question:
        "Tell me about a time you encountered a difficult technical bug in a project. How did you resolve it?",
      intention:
        "To evaluate problem-solving skills, persistence, and debugging methodology.",
      answer:
        "Situation: While building the Admin Panel, I faced a CORS issue that blocked API communication. Task: I needed to fix the request blocking without compromising security. Action: I debugged using browser network logs, researched the CORS policy in Express, and implemented the 'cors' middleware with restricted origin settings. Result: API calls were successful, and I learned about browser security policies in depth."
    },
    {
      question:
        "How do you prioritize your tasks when you have multiple deadlines as a student developer?",
      intention:
        "To evaluate time management and the ability to handle pressure in a professional environment.",
      answer:
        "Situation: Balancing college projects with personal development goals. Task: Meeting a hackathon deadline while managing coursework. Action: I use a Trello board to break down tasks into smaller, manageable tickets, prioritizing based on impact and deadlines using the Eisenhower Matrix. Result: I successfully submitted the project on time while maintaining a 7.69 GPA."
    }
  ],
  skillGaps: [
    { skill: "Cloud Deployment (AWS/Vercel/Render)", severity: "High" },
    { skill: "System Design Fundamentals", severity: "Medium" },
    { skill: "Advanced Docker usage", severity: "Low" }
  ],
  preparationPlan: [
    {
      day: 1,
      focus: "MERN Internals & Security",
      tasks: [
        "Review JWT authentication flow",
        "Implement protected routes in a sample React app",
        "Study best practices for API security"
      ]
    },
    {
      day: 2,
      focus: "React Performance",
      tasks: [
        "Study useMemo, useCallback, and React.memo",
        "Practice using React Profiler",
        "Refactor an existing project component"
      ]
    },
    {
      day: 3,
      focus: "Database & API Design",
      tasks: [
        "Review MongoDB indexing strategies",
        "Refine RESTful API endpoints in current projects",
        "Practice writing efficient aggregation queries"
      ]
    }
  ]
};

const skillClass = (severity) => {
  if (severity === "High") return "high";
  if (severity === "Medium") return "medium";
  return "low";
};

const Interview = () => {
  const [activeTab, setActiveTab] = useState("technical");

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
