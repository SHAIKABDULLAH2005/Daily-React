import React from "react";
const ResumeForm=({data, setData})=>{
    const handleChange=(e)=>{
        setData({...data, [e.target.name]:e.target.value});
    };

    const handlePhotoUpload=(e)=>{
        const file=e.target.files[0];
        const reader= new FileReader();
        reader.onloadend=()=>{
            setData({...data,photo:reader.result});
        };
        if (file) reader.readAsDataURL(file);
    };

    return(
        <div className="form-container">
            <h2>Enter Your Details</h2>
            <input name="name" placeholder="Full Name" value={data.name} onChange={{handleChange}} />
            <input name="email" placeholder="Email" value={data.email} onChange={handleChange} />
            <input name="phone" placeholder="Phone" value={data.phone} onChange={handleChange} />
            <textarea name="education" placeholder="Education" value={data.education} onchange={handleChange} />
            <textarea name="skills" placeholder="Skills" value={data.skills} onchange={handleChange} />
            <textarea name="experiance" placeholder="Experiance" value={data.experiance} onchange={handleChange} />
            <label className="upload-label">Upload Photo</label>
            <input type="file" accept="image/*" onchange={handleChange} />
        </div>
    );
}


export default ResumeForm;