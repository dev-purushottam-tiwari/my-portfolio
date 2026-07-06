import projects from "../../data/projects";

import FeaturedProject from "./FeaturedProject";

import ProjectCard from "./ProjectCard";

const Projects = () => {

  const featured = projects.find(
    project => project.featured
  );

  const others = projects.filter(
    project => !project.featured
  );

  return (

<section
id="projects"
className="py-28"
>

<div className="max-w-7xl mx-auto px-6">

<p className="uppercase tracking-[8px] text-cyan-400">

Portfolio

</p>

<h2 className="text-5xl font-bold mt-3">

Featured Projects

</h2>

<div className="mt-16">

<FeaturedProject project={featured}/>

</div>

<div className="grid md:grid-cols-2 gap-8 mt-20">

{

others.map(project=>(

<ProjectCard

key={project.id}

project={project}

/>

))

}


</div>

</div>

</section>

  );

};

export default Projects;