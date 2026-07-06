import { useEffect } from "react";
import "./ScrollProgress.css";

const ScrollProgress=()=>{

useEffect(()=>{

const progress=document.querySelector(".progress");

window.addEventListener("scroll",()=>{

const total=document.documentElement.scrollHeight-window.innerHeight;

const current=window.scrollY;

progress.style.width=current/total*100+"%";

});

},[]);

return <div className="progress"></div>;

}

export default ScrollProgress;