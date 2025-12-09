import React, { useState } from 'react';
import axios from 'axios';
import ResumeForm from './ResumeForm';
import ResumeOutput from './ResumeOutput';

const API_ENDPOINT = `${import.meta.env.VITE_API_BASE_URL}/resume/analyze`

export default function Home(){
    const[resumeText, setResumeText] = useState('');
    const[jdText, setJdText] = useState('');
    const[loading, setLoading] = useState(false);
    const[result, setResult] = useState(null);
    const[error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);
        if (!resumeText.trim() || !jdText.trim()) {
            setError('Both fields are required.');
            setLoading(false);
            return;
        }
        try {
            const response = await axios.post(API_ENDPOINT, {
                resumeText,
                jdText,
            });
            if (response.data.success) {
                setResult(response.data);
            } else {
                setError('Optimization failed: ' + (response.data.error || JSON.stringify(response.data.details)));
            }
        } catch (error) {
            console.error('API Error:', err);
            setError('API Request Failed. Check your backend server is running and the URL is correct.');
        } finally{
            setLoading(false);
        }
    }
    return(
        <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 min-h-screen">
            <ResumeForm
                resumeText={resumeText}
                setResumeText={setResumeText}
                jdText={jdText}
                setJdText={setJdText}
                handleSubmit={handleSubmit}
                loading={loading}
                error={error}
            />
            <ResumeOutput
                result={result}
                error={error}
            />
            {!result && !error && !loading && (
                <div className="p-8 h-full bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-center text-gray-400">
                    Tailored Resume will appear here after submission.
                </div>
            )}
            <div className='mt-6'>
            <p className="text-md font-semibold text-gray-700">What does tailoring your resume mean?</p>
                <p className="text-sm text-gray-500 mb-6">
                    (Add description: AI/SEO friendly) - *We can replace this with real helper text later.*
            </p>
            </div>
        </div>
    )
}

