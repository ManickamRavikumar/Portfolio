import React from 'react'
import websiteImg1 from '../assets/ecommerce.jpg';
import websiteImg2 from '../assets/food-ecommerce.jpg';

function Projects() {
   const config = {
        projects: [
            {
                id: 1,
                image: websiteImg1,
                description: 'A E-commerce Website. Built with MERN Stack.',
                link: 'https://timely-dusk-825da7.netlify.app/'
            },
            {
                id: 2,
                image: websiteImg2,
                description: 'Food E-commerce website like Swiggy. Built with React.js and Tailwind CSS.',
                link: 'https://euphonious-valkyrie-898f6b.netlify.app/'
            }
        ]
    }

    return (
        <section 
            id='projects' 
            className="flex flex-col py-20 px-5 justify-center bg-primary bg-gradient-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90%">
            
            <div className="w-full">
                <div className="flex flex-col px-10 py-5">
                    <h1 className="text-4xl border-b-4 border-secondary mb-5 w-[150px] font-bold">Projects</h1>
                    <p>These are some of my best projects. I have built these with React, MERN and Tailwind CSS. Check them out.</p>
                </div>
            </div>

            <div className="w-full">
                <div className='flex flex-col md:flex-row px-10 gap-5'>
                    
                    {config.projects.map((project) => (
                        <div key={project.id} className='relative'>
                            <img className='h-[200px] w-[500px]' src={project.image} alt="project" />
                            
                            <div className='project-desc'>
                                <p className='text-center px-5 py-5'>{project.description}</p>
                                <div className='flex justify-center'>
                                    <a href={project.link} className=''>View Project</a>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>

        </section>
    )
}

export default Projects
