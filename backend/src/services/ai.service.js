// Gemini docs -> install package(npm i @google/genai) -> for api key -> google ai studio -> get api key
// The latest SDK expects Google's own Schema object, not a Zod schema.
// oky i m following generateContent() , responseJsonSchema , JSON Schema
// differnce between jsonSchema and Google Schema
// We can configure the structure also -> 


const { GoogleGenAI } = require("@google/genai")
const { z } = require("zod");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});


const interviewReportSchema = {   // JSON Schema for the interview report
  type: "object",

  properties: {
    matchScore: {
      type: "number",
      description:
        "Match score between the candidate's resume and the job description.",
      minimum: 0,
      maximum: 100,
    },

    technicalQuestions: {
      type: "array",
      description:
        "Technical interview questions to assess the candidate's technical knowledge.",
      items: {
        type: "object",
        properties: {
          question: {
            type: "string",
            description: "Technical interview question.",
          },
          intention: {
            type: "string",
            description: "What the interviewer wants to evaluate.",
          },
          answer: {
            type: "string",
            description:
              "Suggested answer with key points, approach, and common mistakes to avoid.",
          },
        },
        required: ["question", "intention", "answer"],
      },
    },

    behavioralQuestions: {
      type: "array",
      description:
        "Behavioral interview questions to evaluate communication and soft skills.",
      items: {
        type: "object",
        properties: {
          question: {
            type: "string",
            description: "Behavioral interview question.",
          },
          intention: {
            type: "string",
            description: "Purpose behind asking this behavioral question.",
          },
          answer: {
            type: "string",
            description:
              "Suggested answer using a structured approach such as STAR.",
          },
        },
        required: ["question", "intention", "answer"],
      },
    },

    skillGaps: {
      type: "array",
      description:
        "Important skills the candidate should improve before the interview.",
      items: {
        type: "object",
        properties: {
          skill: {
            type: "string",
            description: "Missing or weak skill.",
          },
          severity: {
            type: "string",
            enum: ["Low", "Medium", "High"],
            description: "Importance of this skill gap.",
          },
        },
        required: ["skill", "severity"],
      },
    },

    preparationPlan: {
      type: "array",
      description: "A personalized 7-day interview preparation plan.",
      items: {
        type: "object",
        properties: {
          day: {
            type: "integer",
            description: "Day number of the preparation plan.",
          },
          focus: {
            type: "string",
            description: "Main topic to focus on for the day.",
          },
          tasks: {
            type: "array",
            description: "Tasks to complete on that day.",
            items: {
              type: "string",
            },
          },
        },
        required: ["day", "focus", "tasks"],
      },
    },
  },

  required: [
    "matchScore",
    "technicalQuestions",
    "behavioralQuestions",
    "skillGaps",
    "preparationPlan",
  ],
};



async function generateInterviewReport({ resume, selfDescription, jobDescription }) {

    const prompt = `
            You are an experienced technical interviewer and career coach.

            Analyze the candidate's profile using the following information.

            Candidate Resume:
            ${resume}

            Self Description:
            ${selfDescription}

            Job Description:
            ${jobDescription}

            Your task is to generate a comprehensive interview report.

            Instructions:

            - Calculate a realistic match score between the candidate's resume and the job description.
            - Generate technical interview questions based on the candidate's existing skills and the job requirements.
            - For each technical question, explain the interviewer's intention and provide a high-quality sample answer.
            - Generate behavioral interview questions relevant to the candidate's experience.
            - For each behavioral question, explain why it is being asked and provide a sample answer using the STAR (Situation, Task, Action, Result) method wherever appropriate.
            - Identify the most important skill gaps that the candidate should improve before the interview and assign an appropriate severity (Low, Medium, or High).
            - Create a practical 7-day interview preparation plan.
            - Each day should have one focus area and multiple actionable tasks.
            - Base every recommendation on the resume, self-description, and job description provided.
            - Keep the suggestions practical, personalized, and interview-oriented.

            Return only the response requested by the provided JSON schema.
`;


    const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        // model: "gemini-3.6-flash",
        // model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: interviewReportSchema,
        }
    });

    console.log(JSON.parse(response.text));
}

module.exports = generateInterviewReport
