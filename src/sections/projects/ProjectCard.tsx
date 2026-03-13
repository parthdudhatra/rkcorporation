import { Link } from 'react-router-dom';

export interface ProjectType {
    id: string;
    title: string;
    category: string;
    image: string;
    location: string;
}

interface ProjectCardProps {
    project: ProjectType;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
    return (
        <div className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="relative aspect-[4/3] overflow-hidden">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <Link to={`/projects/${project.id}`} className="text-white bg-primary px-6 py-2 rounded font-medium self-start hover:bg-white hover:text-primary transition-colors">
                        View details
                    </Link>
                </div>
            </div>

            <div className="p-6">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider block mb-2">
                    {project.category}
                </span>
                <h3 className="text-xl font-heading font-bold text-dark mb-1 group-hover:text-primary transition-colors">
                    {project.title}
                </h3>
                <p className="text-gray-500 font-medium">
                    {project.location}
                </p>
            </div>
        </div>
    );
};

export default ProjectCard;
