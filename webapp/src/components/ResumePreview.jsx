import React from "react";

const ResumePreview=({data,themeColor})=> {

    return(
        <div className="preview-card" style={{borderTop: `5px solide ${themeColor}`}}>
            {data.photo && <img src="{data.photo}" alt="Profile" className="profile-pic"/>}
            <h2 style={{color: themeColor}}>{data.name ||"Personal Details"}</h2>
            <p>{data.email}</p>
            <p>{data.phone}</p>
            <hr />
            <section>
                <h3 style={{color:themeColor}}>{"Education"}</h3>
                <p>{data.education}</p>
            </section>
            <section>
                <h3 style={{color:themeColor}}>Skills</h3>
                <p>{data.skills}</p>
            </section>
            <section>
                <h3 style={{color:themeColor}}>Experience</h3>
                <p>{data.experience}</p>
            </section>
        </div>
    );
}

export default ResumePreview;