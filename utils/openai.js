// import "dotenv/config";

// const getOpenAIAPIResponse = async(message) => {
//     const options = {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
//         },
//         body: JSON.stringify({
//             model: "gpt-4o-mini",
//             messages: [{
//                 role: "user",
//                 content: message
//             }]
//         })
//     };

//     try {
//         const response = await fetch("https://api.openai.com/v1/chat/completions", options);
//         const data = await response.json();
//         return data.choices[0].message.content; //reply
//     } catch(err) {
//         console.log(err);
//     }
// }

// export default getOpenAIAPIResponse;



import "dotenv/config";
const getOpenAIAPIResponse = async (message) => {
    try {
        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        { role: "user", content: message }
                    ]
                })
            }
        );

        const data = await response.json();

        // 🔴 IMPORTANT: catch Groq errors properly
        if (!response.ok) {
            console.log("Groq API Error:", data);
            return "Groq API failed: " + (data?.error?.message || "Unknown error");
        }

        return data.choices?.[0]?.message?.content || "No response from model";

    } catch (err) {
        console.log("Server error:", err);
        return "Server error while calling Groq";
    }
};

export default getOpenAIAPIResponse;