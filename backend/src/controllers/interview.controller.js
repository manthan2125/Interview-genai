//  multer ki help se hum pdf ko send kar paenge
// pdf-parse ki help se hum uss pdf ke andar ka data read kar paenge


const pdfParse = require("pdf-parse");
const generateInterviewReport = require("../services/ai.service.js");
const interviewReportModel = require("../models/InterviewReport.model.js")


async function generateInterviewReportController(req, res) {

    
    if (!req.file) {
        return res.status(400).json({
            message: "Resume PDF is required."
        });
    } 

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()


    // const pdfData = await pdfParse(req.file.buffer);
    // const resumeContent = pdfData.text;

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


module.exports = {
    generateInterviewReportController
}