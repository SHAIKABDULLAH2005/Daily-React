import React, { forwardRef } from "react";

const ResumePreview = forwardRef(({ resumeData }, ref) => (
  <div ref={ref} className="bg-white p-6 rounded-2xl shadow-md">
    <h2 className="text-2xl font-bold mb-2">{resumeData.name || "Your Name"}</h2>
    <p className="text-gray-600 mb-4">{resumeData.email || "your@email.com"}</p>

    <h3 className="text-xl font-semibold mb-2">{resumeData.role || "Job Role"}</h3>

    <section className="mb-3">
      <h4 className="font-semibold text-gray-800">Summary</h4>
      <p className="text-gray-700">{resumeData.summary || "Your AI-generated summary will appear here."}</p>
    </section>

    <section className="mb-3">
      <h4 className="font-semibold text-gray-800">Skills</h4>
      <p className="text-gray-700">{resumeData.skills || "Your skills will appear here."}</p>
    </section>

    <section className="mb-3">
      <h4 className="font-semibold text-gray-800">Experience</h4>
      <p className="text-gray-700">{resumeData.experience || "Your experience details will appear here."}</p>
    </section>

    <section>
      <h4 className="font-semibold text-gray-800">Education</h4>
      <p className="text-gray-700">{resumeData.education || "Your education details will appear here."}</p>
    </section>
  </div>
));

export default ResumePreview;
