const mongoose = require("mongoose");
/**
 * Jo user provide krega
 * - Job description scheme : String
 * - resume text : String
 * - Self description : String
 * - matchScore : Number
 *
 * Jo AI ki help se generate krenge
 * - Technical ques : 
 *                   [{
 *                      question : "",
 *                      intention : "",
 *                      answer : ""
 *                    }]
 * - Behavioural ques : 
 *                    [{
 *                      question : "",
 *                      intention : "",
 *                      answer : ""
 *                    }]
 * - SKill gaps : [{
 *                  skill : "",
 *                  severity : {
 *                              type: String,
 *                              enum : ["Low", "Medium","High"]   
 *                              }
 *                  }]
 * - preparation plan : [{
 *                          day: Number,
 *                          focus : String,
 *                          tasks : [String]
 * }]
 */


// sub schemas for technical questions, behavioral questions, skill gaps, and preparation plan
const technicalQuestionSchema = new mongoose.Schema({
    question : {
        type: String,
        required: [true, "Technical Question is required"]
    },
    intention : {
        type: String,
        required: [true, "Intention is required"]
    },
    answer : {
        type: String,
        required: [true, "Answer is required"]
    },
}, {_id: false})

const behavioralQuestionSchema = new mongoose.Schema({
    question : {
        type: String,
        required: [true, "Technical Question is required"]
    },
    intention : {
        type: String,
        required: [true, "Intention is required"]
    },
    answer : {
        type: String,
        required: [true, "Answer is required"]
    },
}, { _id: false})

const skillGapSchema = new mongoose.Schema({
    skill : {
        type: String,
        required: [true, "Skill is required"]
    },
    severity : {
        type: String,
        enum : ["Low", "Medium","High"],
        required: [true, "Severity is required"]
    }
}, { _id: false})

const preparationPlanSchema = new mongoose.Schema({
    day : {
        type: Number,   
        required: [true, "Day is required"]
    },
    focus : {
        type: String,
        required: [true, "Focus is required"]
    },
    tasks : [{
        type: String,
        required: [true, "Task is required"]
    }]
}, { _id: false})



const interviewReportSchema = new mongoose.Schema({
    jobDescription : {
        type: String,
        required: [true, "Job Description is required"]
    },
    resume: {
        type: String
    },
    selfDescription: {
        type: String
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100
    },
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestions: [behavioralQuestionSchema],
    skillGaps: [skillGapSchema],
    preparationPlan: [preparationPlanSchema],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    title: {
        type: String,
        required: [true, "Job title is required"]
    }

}, { timestamps:  true});

const interviewReportModel = mongoose.model("InterviewReport", interviewReportSchema);

module.exports = interviewReportModel;