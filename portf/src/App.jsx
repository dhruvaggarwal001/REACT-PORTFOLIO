import React from "react";
import Header from "./Header";
import ProjectCard from "./ProjectCard";
import Footer from "./Footer";
const App = () => {
  const projects = [
    {
      title: "IMS KART",
      description: "It is an e-commerce website made with HTML, CSS and JavaScript"
    },
    {
      title: "ToDo List",
      description: "A website made with HTML, CSS and JavaScript to manage daily tasks easily"
    },
    {
      title: "Buuble Game",
      description: "A web game made with HTML, CSS and JavaScript"
    },
  ]
  return (
    <div>
      <div>
        <Header />
      </div>
      <div>
        {projects.map((project,index) => (
          <ProjectCard key={index} title={project.title} description={project.description}/>
        ))}
      </div>
      <div>
        <Footer />
      </div>
    </div>
  )
}

export default App