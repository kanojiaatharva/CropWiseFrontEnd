
import React from 'react';
import PageTitle from '../components/PageTitle';

interface ResourceCardProps {
    title: string;
    description: string;
    link: string;
    category: string;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ title, description, link, category }) => (
    <a href={link} target="_blank" rel="noopener noreferrer" className="block bg-white p-6 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2">{category}</span>
        <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </a>
);

const Resources: React.FC = () => {
    const resources = [
        { title: "Government of Punjab - Agriculture Dept.", description: "Official portal for schemes, policies, and farmer resources from the Punjab government.", link: "#", category: "Government Portal" },
        { title: "NABARD - National Bank for Agriculture", description: "Information on financial schemes, loans, and rural development programs.", link: "#", category: "Finance" },
        { title: "ICAR - e-Courses for Farmers", description: "Free online courses on various agricultural practices and technologies.", link: "#", category: "E-Learning" },
        { title: "Modern Farming Techniques", description: "A comprehensive guide to modern methods like hydroponics, vertical farming, and precision agriculture.", link: "#", category: "Guide" },
        { title: "Pest and Disease Management Handbook", description: "An extensive handbook for identifying and managing common crop pests and diseases.", link: "#", category: "Handbook" },
        { title: "Sustainable & Organic Farming Practices", description: "Learn about eco-friendly farming methods that improve soil health and reduce chemical use.", link: "#", category: "Sustainability" },
    ];

    return (
        <div className="max-w-6xl mx-auto">
            <PageTitle
                title="Farming Information & Resources"
                subtitle="A curated list of valuable resources to help you learn, grow, and succeed."
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {resources.map((res, index) => (
                    <ResourceCard key={index} {...res} />
                ))}
            </div>
        </div>
    );
};

export default Resources;
