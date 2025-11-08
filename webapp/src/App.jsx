import React,{useState} from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import ColorPicker from "./components/ColorPicker";
import "./App.css";

const App=()=>{
  const[resumeData,setResumeData]=useState({
    name: "",
    email:"",
    phone:"",
    educations:"",
    skills:"",
    experience:"",
    photo:null,
  });


const[themeColor,setThemeColor]=useState("#0077ff");

return(
  <div className="app-container">
    <h1 className="Title">Creative Resume Builder</h1>
    <ColorPicker themeColor={themeColor} setThemeColor={setThemeColor}/>
    <div className="main-layout">
      <ResumeForm data={resumeData} setData={setResumeData} />
      <ResumePreview data={resumeData} themeColor={themeColor}/>
    </div>
  </div>
);
}


export default App;