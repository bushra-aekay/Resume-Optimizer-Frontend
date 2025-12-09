import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";



export default function ResumeForm({loading, error, resumeText, jdText, setResumeText, setJdText, handleSubmit}) {
    const isDisabled = loading || !resumeText.trim() || !jdText.trim();
    return(
        <form onSubmit={handleSubmit} className="min-h-screen  flex flex-col gap-6 p-4 rounded-lg relative h-full">
            <div className=" grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="shadow-2xl border-none">
                <CardHeader className="pb-2">
                    <Label htmlFor="resume-text" className="text-lg font-semibold">Enter Resume Text</Label>
                </CardHeader>
                <CardContent className=""> 
                    <Textarea 
                        id="resume-text"
                        value={resumeText}
                        onChange={(e)=> setResumeText(e.target.value)}
                        placeholder="Paste your resume text here [the more the info, the better]" 
                        rows={10} 
                        className="w-full min-h-[300px] resize-y"
                        required
                        />    
                </CardContent>
            </Card>
            <Card className="shadow-2xl border-none">
                <CardHeader className="pb-2">
                    <Label htmlFor="jd-text" className="text-lg font-semibold">Enter Job Description</Label>
                </CardHeader>
                <CardContent className="">
                    <Textarea
                        id="jd-text"
                        value={jdText}
                        onChange={(e) => setJdText(e.target.value)}
                        placeholder="Paste the Job Description here..."
                        rows={10}
                        className="w-full min-h-[300px] resize-y"
                        required
                    />
                </CardContent>
            </Card>                
            </div>
            <div className="flex justify-end">
                    <Button 
                        type="submit"
                        disabled={isDisabled}
                        className="h-10 px-6 font-semibold transition-all duration-300"
                    >
                        {loading ? 'Optimizing...' : 'Get Tailored Resume'}
                    </Button>
                </div>
                <div className="mt-4">            
                {error && (
                    <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">
                        {error}
                    </div>
                )}
            </div>
        </form>
    )
}