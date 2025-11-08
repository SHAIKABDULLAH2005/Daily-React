import axios from "axios";
import { useState } from "react";


const AiButton = ({ resumeData, setResumeData }) => {
  const [loading, setLoading] = useState(false);

  const handleAIGenerate = async () => {
    if (!resumeData.role || !resumeData.skills) {
      alert("Please fill in your Role and Skills before using AI.");
      return;
    }

    setLoading(true);

    try {
      const prompt = `
      Create a short, professional resume summary for a ${resumeData.role}.
      Include these skills: ${resumeData.skills}.
      Experience: ${resumeData.experience || "Not specified"}.
      Use an HR-friendly tone.
      `;

      const response = await axios.post(
        "https://api.openai.com/v1/completions",
        {
          model: "text-davinci-003",
          prompt: prompt,
          max_tokens: 120,
        },
        {
          headers: {
            Authorization: `Bearer YOUR_OPENAI_API_KEY`, // Replace with your actual API key
          },
        }
      );

      const aiText = response.data.choices[0].text.trim();

      setResumeData({
        ...resumeData,
        summary: aiText,
      });
    } catch (error) {
      console.error(error);
      alert("AI generation failed. Check your API key or network connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleAIGenerate}
      disabled={loading}
      className={`w-full mt-3 py-2 rounded-xl text-white font-semibold 
        ${loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"}
      `}
    >
      {loading ? "Generating..." : "✨ Generate Summary with AI"}
    </button>
  );
};

export default AiButton;
