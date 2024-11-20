import './experienceCard.css';

interface experienceCardProps {
    dateRange: string,
    position: string,
    company: string,
    tools: Array<string>
}

const experienceCards: Array<experienceCardProps> = [
    {
        dateRange: "July 2023 - Present",
        position: "Fullstack Software Engineer",
        company: "Goldman Sachs",
        tools: ["Typescript", "Java", "Python", "AWS", "React"]
    },
    {
        dateRange: "June 2022 - Aug 2022",
        position: "Software Engineer Intern",
        company: "Goldman Sachs",
        tools: ["Typescript", "REST API", "Docker", "CI/CD"]
    },
    {
        dateRange: "June 2021 - Sept 2021",
        position: "Software Engineer Intern",
        company: "Yahoo!",
        tools: ["Python", "Java", "Pandas", "Numpy"]
    }
]

export default function ExperienceCard() {
        {experienceCards.map(card => 
            <>
                <div className='dateRange'>
                    {card.dateRange}
                </div>
                <div className='info'>
                    
                </div>
            </>
        )}
}
