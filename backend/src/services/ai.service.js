// Gemini docs -> install package(npm i @google/genai) -> for api key -> google ai studio -> get api key


const { GoogleGenAI } = require("@google/genai")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

async function invokeGeminiAi() {
    //  -------------This is actual docs of gemini-------------------------------
    // const interaction = await ai.interactions.create({
    //     model: "gemini-3.6-flash",
    //     input: "Hello Gemini ! Explain what is interview",
    // });

    // console.log(interaction.output_text);

    // ------------------This is as per lecture------------------------------------- 

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: "Hello Gemini ! Explain what is interview"
    });

    console.log(response.text);

}

module.exports = invokeGeminiAi;
