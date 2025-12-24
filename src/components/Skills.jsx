import React from 'react'


const TechSkills = [
    "HTML","CSS","JavaScript","React.Js","Redux","Redux-toolkit","Node.Js","Express.Js","TailwindCSS","Restfull APIs"
]

const Skills = () => {
  return (
        <div className="bg-zinc-950 py-6 overflow-hidden">
            <div>
                <div className="inline-flex animate-[skills-marquee_20s_linear_infinite] hover:pause">
                {TechSkills.map((name) => (
                    <div key={name} className="bg-zinc-900 rounded border-2 border-amber-600 flex items-center justify-center w-40 h-20 mx-5">
                       <h1 className="text-white text-center text-sm">{name}</h1>
                    </div>
                ))}
                </div>
            </div>
        </div>
  )
}

export default Skills
