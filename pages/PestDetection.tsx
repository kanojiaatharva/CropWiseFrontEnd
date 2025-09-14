
import React, { useState, useCallback } from 'react';
import { analyzeCropImage } from '../services/geminiService';
import Loader from '../components/Loader';
import PageTitle from '../components/PageTitle';
import type { DiseaseAnalysis } from '../types';

const PestDetection: React.FC = () => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [prompt, setPrompt] = useState<string>('');
    const [analysis, setAnalysis] = useState<DiseaseAnalysis | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
            setAnalysis(null);
            setError('');
        }
    };

    const handleSubmit = useCallback(async () => {
        if (!imageFile) {
            setError('Please upload an image first.');
            return;
        }
        setLoading(true);
        setError('');
        setAnalysis(null);
        try {
            const resultString = await analyzeCropImage(imageFile, prompt);
            const resultJson = JSON.parse(resultString);
            if (resultJson.error) {
                setError(resultJson.error);
            } else {
                setAnalysis(resultJson);
            }
        } catch (err) {
            setError('Failed to parse the analysis result. The AI may have returned an unexpected format. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [imageFile, prompt]);
    
    return (
        <div className="max-w-4xl mx-auto">
            <PageTitle 
                title="AI Pest & Disease Detection"
                subtitle="Upload an image of your crop to get an instant diagnosis and treatment recommendations from our AI."
            />

            <div className="bg-white p-8 rounded-xl shadow-lg space-y-6">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div>
                        <label className="block text-lg font-semibold text-gray-700 mb-2">1. Upload Crop Image</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                            <div className="space-y-1 text-center">
                                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
                                <div className="flex text-sm text-gray-600"><label htmlFor="crop-image-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-green-600 hover:text-green-500 focus-within:outline-none"><span>Upload a file</span><input id="crop-image-upload" name="crop-image-upload" type="file" className="sr-only" accept="image/*" onChange={handleFileChange} /></label><p className="pl-1">or drag and drop</p></div>
                                <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                            </div>
                        </div>
                         {imagePreview && (<div className="mt-4"><p className="font-semibold text-gray-700">Image Preview:</p><img src={imagePreview} alt="Crop preview" className="mt-2 rounded-lg object-cover w-full h-auto max-h-64 shadow-md"/></div>)}
                    </div>
                    <div className="space-y-6">
                        <div>
                            <label htmlFor="prompt" className="block text-lg font-semibold text-gray-700 mb-2">2. Add Notes (Optional)</label>
                            <textarea id="prompt" name="prompt" rows={4} className="w-full p-3 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500" placeholder="e.g., 'These spots appeared yesterday on the lower leaves.'" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-700 mb-2">3. Analyze</h3>
                             <button onClick={handleSubmit} disabled={loading || !imageFile} className="w-full bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center space-x-2"><span>{loading ? 'Analyzing...' : 'Get AI Diagnosis'}</span></button>
                        </div>
                    </div>
                </div>

                {error && <div className="mt-6 p-4 bg-red-100 text-red-700 rounded-md">{error}</div>}
                {loading && <div className="mt-6"><Loader text="Our AI is examining your crop..." /></div>}
                {analysis && (
                    <div className="mt-8 pt-6 border-t border-gray-200">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Analysis Result</h2>
                        <div className="bg-green-50 p-6 rounded-lg space-y-4">
                            <div><h3 className="text-xl font-semibold text-green-800">Identified Issue: <span className="font-bold">{analysis.disease}</span></h3><p className="mt-1 text-gray-700">{analysis.description}</p></div>
                             <div><h4 className="text-lg font-semibold text-green-800">Possible Causes</h4><ul className="list-disc list-inside mt-1 text-gray-700 space-y-1">{analysis.causes.map((cause, index) => <li key={index}>{cause}</li>)}</ul></div>
                            <div><h4 className="text-lg font-semibold text-green-800">Recommendations</h4><ul className="list-disc list-inside mt-1 text-gray-700 space-y-1">{analysis.recommendations.map((rec, index) => <li key={index}>{rec}</li>)}</ul></div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PestDetection;
