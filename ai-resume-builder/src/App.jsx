import { useState, useRef } from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import { useReactToPrint } from "react-to-print";
import "./App.css"

function App() {
  const [resumeData, setResumeData] = useState({
    name: "",
    email: "",
    role: "",
    skills: "",
    experience: "",
    education: "",
    summary: "",
  });

  const resumeRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => resumeRef.current,
    documentTitle: `${resumeData.name}_Resume`,
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-6">🧠 AI Resume Builder</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
        <ResumePreview ref={resumeRef} resumeData={resumeData} />
      </div>

      <div className="text-center mt-6">
        <button
          onClick={handlePrint}
          className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
        >
          Download as PDF
        </button>
      </div>
    </div>
  );
}

export default App;
