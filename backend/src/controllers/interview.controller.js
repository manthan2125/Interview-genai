//  multer ki help se hum pdf ko send kar paenge
// pdf-parse ki help se hum uss pdf ke andar ka data read kar paenge


const pdfParse = require("pdf-parse");
const {generateInterviewReport, generateResumePdf} = require("../services/ai.service.js");
const interviewReportModel = require("../models/InterviewReport.model.js")

/**
 * @description Controller to generate interview report based on user's self-description, resume, and job description.
 */
async function generateInterviewReportController(req, res) {
    
    if (!req.file) {
        return res.status(400).json({
            message: "Resume PDF is required."
        });
    } 

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    

    const { selfDescription, jobDescription } = req.body;

    if (!selfDescription || !jobDescription) {
        return res.status(400).json({
            message: "selfDescription and jobDescription are required."
        });
    }

    const interviewReportByAi = await generateInterviewReport({    // api call hai ek trh se jo ki ek response bhejega
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    });

    console.log(interviewReportByAi)


    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAi
    });

    res.status(201).json({
        message: "Interview report generated successfully",
        interviewReport
    })

}
  
/**
 * @description Controller to get an interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res){
    const { interviewId } = req.params;
    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id });

    if(!interviewReport){
        return re.status(404).json({
            message: "Interview Report not found."
        })
    }

    res.status(200).json({
        message: "Interview Report fetched successfully",
        interviewReport
    })
}

/**
 * @description Controller to get all interview reports of the logged-in user.
 */
async function getAllInterviewReportsController(req, res){
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1}).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview Reports fetched successfully",
        interviewReports
    })
}

/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res){
    const {interviewReportId} = req.params

    const interviewReport = await interviewReportModel.findById(interviewReportId);

    if(!interviewReport){
        return res.status(404).json({
            message: "Interview report not found"
        })
    }

    const {resume, jobDescription, selfDescription} = interviewReport

    const pdfBuffer = await generateResumePdf({resume, jobDescription, selfDescription});

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}


module.exports = {
    generateInterviewReportController,
    getInterviewReportByIdController,
    getAllInterviewReportsController,
    generateResumePdfController
}