import "./Skills.css";

import {
FaHtml5,
FaCss3Alt,
FaJs,
FaReact,
FaGitAlt,
FaGithub,
FaFigma,
FaNodeJs,

} from "react-icons/fa";

import {
  SiUnity,
  SiTailwindcss,
  SiFirebase,
  SiSupabase,
  SiPython,
  SiExpress,
  SiMysql,
  SiMongodb,
} from "react-icons/si";

function Skills(){

return(

<div className="skills">
<div className="skills-slider">
<div className="skills-track">

<FaHtml5/>
<FaCss3Alt/>
<FaJs/>
<FaReact/>


<SiMysql/>
<SiPython/>
<SiSupabase/>

<FaNodeJs/>
<SiExpress/>
<SiMongodb/>

<FaGitAlt/>
<FaGithub/>
<FaFigma/>

<SiUnity/>
<SiTailwindcss/>
<SiFirebase/>


</div>

</div>

</div>

)

}

export default Skills;