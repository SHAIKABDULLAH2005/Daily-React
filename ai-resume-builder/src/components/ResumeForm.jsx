import axios from "axios";
import AiButton from "./AiButton";


const ResumeForm = ({ resumeData, setResumeData }) => {
  const handleChange = (e) => {
    setResumeData({ ...resumeData, [e.target.name]: e.target.value });
  };

  const generateWithAI = async () => {
    try {
      const prompt = `Write a professional resume summary for a ${resumeData.role} with skills: ${resumeData.skills} and experience: ${resumeData.experience}`;
      
      const response = await axios.post("https://api.openai.com/v1/completions", 
        {
          model: "text-davinci-003",
          prompt: prompt,
          max_tokens: 100,
        },
        {
          headers: {
            Authorization: `Bearer YOUR_OPENAI_API_KEY`, // Replace this
          },
        }
      );

      setResumeData({
        ...resumeData,
        summary: response.data.choices[0].text.trim(),
      });
    } catch (error) {
      alert("AI generation failed. Check your API key or connection.");
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Enter Your Details</h2>

      {["name", "email", "role", "skills", "experience", "education"].map((field) => (
        <div key={field} className="mb-3">
          <label className="block font-medium capitalize mb-1">{field}</label>
          <input
            type="text"
            name={field}
            value={resumeData[field]}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-200"
          />
        </div>
      ))}
      <AiButton resumeData={resumeData} setResumeData={setResumeData} />


      <button>
        ✨ Generate with AI
      </button>
    </div>
  );
};

export default ResumeForm;
