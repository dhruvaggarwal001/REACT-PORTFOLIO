import React from "react";
const ProjectCard = ({title, description}) => {
    return (
        <div>
           <div>
            <h3 style={{marginLeft: "70px"}}>{title}:</h3>
            <p style={{marginLeft: "120px"}}>{description}</p>
           </div>
        </div>
    )
}

export default ProjectCard