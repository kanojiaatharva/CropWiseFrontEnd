import React, { useState, useCallback } from 'react';
import { getMarketPriceAnalysis } from '../services/geminiService';
import Loader from '../components/Loader';
import PageTitle from '../components/PageTitle';

const MarketPrices: React.FC = () => {

    const [crop, setCrop] = useState('');
    const [region, setRegion] = useState('');
    const [analysis, setAnalysis] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!crop || !region) {
            setError('Please provide both crop and region.');
            return;
        }

        setLoading(true);
        setError('');
        setAnalysis('');

        try {
            const result = await getMarketPriceAnalysis(crop, region);
            setAnalysis(result);

        } catch (err) {

            setError('An error occurred while fetching market data.');
            console.error(err);

        } finally {
            setLoading(false);

        }

    }, [crop, region]);

    return (

        <div className="max-w-4xl mx-auto">

            <PageTitle
                title="Market Price Analysis"
                subtitle="Get AI-powered insights into current and forecasted market prices for your crops."
            />

            <div className="bg-white p-8 rounded-xl shadow-lg">

                <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-end gap-4 mb-8">
                    <div className="flex-grow w-full">
                        <label htmlFor="crop" className="block text-sm font-medium text-gray-700">Crop Name</label>
                        <input type="text" id="crop" value={crop} onChange={(e) => setCrop(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" placeholder="e.g., Wheat, Tomato" required />
                    </div>
                    <div className="flex-grow w-full">
                        <label htmlFor="region" className="block text-sm font-medium text-gray-700">Region/Market</label>
                        <input type="text" id="region" value={region} onChange={(e) => setRegion(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" placeholder="e.g., Punjab" required />
                    </div>
                    <button type="submit" disabled={loading} className="w-full md:w-auto bg-green-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors h-10 flex-shrink-0">
                        {loading ? 'Fetching...' : 'Analyze'}
                    </button>
                </form>

                {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
                
                <div className="bg-gray-50 p-6 rounded-lg min-h-[20rem] flex items-center justify-center">
                    {loading && <Loader text="Analyzing market trends..." />}
                    {!loading && !analysis && (
                        <div className="text-center text-gray-500">
                             <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                            <p className="mt-2 font-semibold">Market analysis will be displayed here.</p>
                        </div>
                    )}
                     {analysis && <div className="prose prose-green max-w-none text-gray-700 whitespace-pre-wrap">{analysis}</div>}
                </div>
                
            </div>
        </div>
    );
};

export default MarketPrices;
