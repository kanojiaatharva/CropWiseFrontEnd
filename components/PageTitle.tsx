
import React from 'react';

interface PageTitleProps {
    title: string;
    subtitle: string;
}

const PageTitle: React.FC<PageTitleProps> = ({ title, subtitle }) => {
    return (
        <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">{title}</h1>
            <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500">{subtitle}</p>
        </div>
    );
};

export default PageTitle;
