
import React, { useState, useCallback } from 'react';
import { getCropAdvisory } from '../services/geminiService';
import Loader from '../components/Loader';
import PageTitle from '../components/PageTitle';

const CropAdvisory: React.FC = () => {

    const [location, setLocation] = useState('');
    const [soilType, setSoilType] = useState('');
    const [cropHistory, setCropHistory] = useState('');
    const [advisory, setAdvisory] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();

        if (!location || !soilType) {
            setError('Please fill in at least Location and Soil Type.');
            return;
        }
        setLoading(true);
        setError('');
        setAdvisory('');

        try {
            const result = await getCropAdvisory(location, soilType, cropHistory);
            setAdvisory(result);
        } catch (err) {
            setError('An error occurred while fetching the advisory.');
            console.error(err);
        } finally {
            setLoading(false);
        }

    }, [location, soilType, cropHistory]);

    return (

        <div className="max-w-4xl mx-auto">
            <PageTitle
                title="Smart Crop Advisory"
                subtitle="Get personalized crop and fertilizer recommendations based on your farm's unique conditions."
            />

            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-lg">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Enter Farm Details</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location (City/District)</label>
                            <input type="text" id="location" value={location} onChange={(e) => setLocation(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" placeholder="e.g., Punjab, Ludhiana" required />
                        </div>
                        <div>
                            <label htmlFor="soilType" className="block text-sm font-medium text-gray-700">Soil Type</label>
                            <select id="soilType" value={soilType} onChange={(e) => setSoilType(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" required>
                               
                                <option value="" disabled>Select soil type</option>
                                <option value="Alluvial">Alluvial Soil</option>
                                <option value="Black">Black Soil</option>
                                <option value="Red">Red Soil</option>
                                <option value="Laterite">Laterite Soil</option>

                                <option value="Desert">Desert Soil</option>                                                                
                                <option value="Mountain">Mountain Soil</option>
                                
                            </select>

                        </div>
                        <div>
                            <label htmlFor="cropHistory" className="block text-sm font-medium text-gray-700">Previous Crop (Optional)</label>
                            <input type="text" id="cropHistory" value={cropHistory} onChange={(e) => setCropHistory(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" placeholder="e.g., Wheat" />
                        </div>
                        {error && <p className="text-red-500 text-sm">{error}</p>}
                        <button type="submit" disabled={loading} className="w-full bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors">
                            {loading ? 'Generating Advice...' : 'Get AI Advisory'}
                        </button>
                    </form>
                </div>

                <div className="bg-gray-100 p-8 rounded-xl">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">AI Recommendations</h2>
                    {loading && <Loader text="Generating your personalized report..." />}
                    {!loading && !advisory && (
                        <div className="text-center text-gray-500 py-10">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                            <p className="mt-2 font-semibold">Your advisory report will appear here.</p>
                        </div>
                    )}
                    {advisory && <div className="prose prose-green max-w-none text-gray-700 whitespace-pre-wrap">{advisory}</div>}
                </div>
            </div>
        </div>
    );
};

export default CropAdvisory;
