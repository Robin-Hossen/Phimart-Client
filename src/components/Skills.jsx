import { useState } from "react";


const Skills = () => {
    const [skills,setSkills]=useState(['python','javascript']);
    const handleskills=()=>{
        //add skill
        // setSkills([...skills,"React"])
        //Remove
        // setSkills(skills.filter((item)=>item!="python"));
        //Update
        setSkills(
            skills.map((item)=>(item=="javascript"?(item="React"):item))
        )
    }
    
    return (
        <div className="m-5">
            <ul className="list-disc">
                {skills.map((skills)=>(
                    <li key={skills}>{skills}</li>
                ))}
            </ul>
            <button onClick={handleskills} className="bg-amber-400 p-2 rounded-sm mt-2">Update skills</button>
        </div>
    );
};

export default Skills;