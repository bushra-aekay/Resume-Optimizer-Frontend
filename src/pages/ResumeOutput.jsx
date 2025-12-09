// import React from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Label } from '@/components/ui/label';
// import { Button } from '@/components/ui/button';
// const JsonOutput = ({ data }) => (
//     <pre className='p-4 bg-gray-50 border border-gray-200 rounded-lg overflow-auto max-h-[700px] text-sm font-mono whitespace-pre-wrap'>
//         {JSON.stringify(data,null,2)}
//     </pre>
// );

// export default function ResumeOutput({result, error}){
//     if(!result || error){
//         return null;
//     }
//     const tailoredData = result.tailoredResume //check in backend if u named this the same
//     return(
//          <Card className="shadow-xl h-full border-green-500/50">
//             <CardHeader className="pb-2">
//                 <Label className="text-lg font-semibold text-green-700">Tailored Resume</Label>
//             </CardHeader>
//             <CardContent className="p-4 pt-0">
//                 <JsonOutput data={tailoredData} />
//             </CardContent>
//         </Card>
//     )
// }

// This function takes the JSON data and returns the raw LaTeX string

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button'; // Ensure Button is imported

// ----------------------------------------------------------------------
// 1. DATA TO LATEX STRING GENERATOR (The core logic)
// ----------------------------------------------------------------------

// This function takes the JSON data and returns the raw LaTeX string
const getLatexStringFromData = (data) => {
    if (!data) {
        return "% ERROR: Data object is null. Check API call result.";
    }

    // --- Helper to format contact info (resilient to missing data) ---
    const formatContactInfo = (info) => {
        if (!info) return '';
        
        const parts = [];
        // Note: The template requires \hrefWithoutArrow, which is defined in the preamble.
        if (info.phone) parts.push(`\\mbox{\\hrefWithoutArrow{tel:${info.phone}}{${info.phone}}}`);
        if (info.email) parts.push(`\\mbox{\\hrefWithoutArrow{mailto:${info.email}}{${info.email}}}`);
        
        // Safely extract username for LinkedIn/GitHub URLs
        const getUsername = (url) => url ? url.split('/').filter(p => p).pop() : null;

        if (info.linkedin) {
            const username = getUsername(info.linkedin);
            if (username) parts.push(`\\mbox{\\hrefWithoutArrow{https://linkedin.com/in/${username}}{linkedin.com/in/${username}}}`);
        }
        if (info.github) {
            const username = getUsername(info.github);
            if (username) parts.push(`\\mbox{\\hrefWithoutArrow{https://github.com/${username}}{github.com/${username}}}`);
        }
        
        // This inserts \kern 5.0 pt \AND \kern 5.0 pt between each part
        return parts.join('\\kern 5.0 pt\\AND\\kern 5.0 pt');
    };

    // --- Helper for Experience section ---
    const formatExperience = (experience) => {
        // GUARD: Check if it's an array and if it has items
        if (!Array.isArray(experience) || experience.length === 0) return ''; 
        
        return experience.map(job => {
            // Split bullets by ';' and format them for the \highlights environment
            const bullets = (job.bullets || '').split(';').map(bullet => 
                `\\item ${bullet.trim()}`
            ).join('\n');
            
            return `
\\begin{twocolentry}{
    ${job.duration || ''}
}
    \\textbf{${job.title || ''}}, ${job.company || ''}
\\end{twocolentry}

\\vspace{0.10 cm}
\\begin{onecolentry}
    \\begin{highlights}
${bullets}
    \\end{highlights}
\\end{onecolentry}


\\vspace{0.2 cm}
`;
        }).join('');
    };
    
    // --- Helper for Education section ---
    const formatEducation = (education) => {
         // GUARD: Check if it's an array and if it has items
        if (!Array.isArray(education) || education.length === 0) return '';
        
        return education.map(edu => `
\\begin{twocolentry}{
    ${edu.dates || ''}
}
    \\textbf{${edu.institution || ''}}, ${edu.degree || ''} in ${edu.fieldOfStudy || ''}
\\end{twocolentry}

\\vspace{0.10 cm}
`).join('');
    };

    // --- Helper for Skills section ---
    const formatSkills = (skills) => {
        if (!skills) return ''; 

        const technicalSkills = Array.isArray(skills.technical) ? skills.technical.join(', ') : '';
        const softSkills = Array.isArray(skills.soft) ? skills.soft.join(', ') : '';
        
        // Only return the section content if there is actually data
        if (!technicalSkills && !softSkills) return '';

        return `
\\section{Technical Skills}

\\begin{onecolentry}
    \\textbf{Technologies:} ${technicalSkills}
\\end{onecolentry}

\\vspace{0.2 cm}

\\begin{onecolentry}
    \\textbf{Soft Skills:} ${softSkills}
\\end{onecolentry}
`;
    };
    
    // ----------------------------------------------------------------------
    // 2. CALL FORMATTING HELPERS
    // ----------------------------------------------------------------------
    const contactInfoContent = formatContactInfo(data.contactInfo);
    const experienceContent = formatExperience(data.experience);
    const educationContent = formatEducation(data.education);
    const skillsContent = formatSkills(data.skills);

    const candidateName = data.contactInfo?.name || 'Candidate Name';
    const profileSummary = data.summary || 'Summary not provided by AI.';

    // ----------------------------------------------------------------------
    // 3. FINAL TEMPLATE STRING (Your exact Overleaf template structure)
    // ----------------------------------------------------------------------
    const latexString = `
\\documentclass[10pt, letterpaper]{article}

% Packages:
\\usepackage[
    ignoreheadfoot,
    top=2 cm,
    bottom=2 cm,
    left=2 cm,
    right=2 cm,
    footskip=1.0 cm,
]{geometry}
\\usepackage{titlesec}
\\usepackage{tabularx}
\\usepackage{array}
\\usepackage[dvipsnames]{xcolor}
\\definecolor{primaryColor}{RGB}{0, 0, 0}
\\usepackage{enumitem}
\\usepackage{fontawesome5}
\\usepackage{amsmath}
\\usepackage[
    pdftitle={${candidateName}'s Resume},
    pdfauthor={${candidateName}},
    colorlinks=true,
    urlcolor=primaryColor
]{hyperref}
\\usepackage[pscoord]{eso-pic}
\\usepackage{calc}
\\usepackage{bookmark}
\\usepackage{lastpage}
\\usepackage{changepage}
\\usepackage{paracol}
\\usepackage{ifthen}
\\usepackage{needspace}
\\usepackage{iftex}

% Ensure that generate pdf is machine readable/ATS parsable:
\\ifPDFTeX
    \\input{glyphtounicode}
    \\pdfgentounicode=1
    \\usepackage[T1]{fontenc}
    \\usepackage[utf8]{inputenc}
    \\usepackage{lmodern}
\\fi

\\usepackage{charter}

% Some settings:
\\raggedright
\\AtBeginEnvironment{adjustwidth}{\partopsep0pt}
\\pagestyle{empty}
\\setcounter{secnumdepth}{0}
\\setlength{\\parindent}{0pt}
\\setlength{\\topskip}{0pt}
\\setlength{\\columnsep}{0.15cm}
\\pagenumbering{gobble}

\\titleformat{\\section}{\\needspace{4\\baselineskip}\\bfseries\\large}{}{0pt}{}[\\vspace{1pt}\\titlerule]

\\titlespacing{\\section}{
    % left space:
    -1pt
}{
    % top space:
    0.3 cm
}{
    % bottom space:
    0.2 cm
}

\\renewcommand\\labelitemi{$\\vcenter{\\hbox{\\small$\\bullet$}}$}
\\newenvironment{highlights}{
    \\begin{itemize}[
        topsep=0.10 cm,
        parsep=0.10 cm,
        partopsep=0pt,
        itemsep=0pt,
        leftmargin=0 cm + 10pt
    ]
}{
    \\end{itemize}
}

\\newenvironment{onecolentry}{
    \\begin{adjustwidth}{
        0 cm + 0.00001 cm
    }{
        0 cm + 0.00001 cm
    }
}{
    \\end{adjustwidth}
}

\\newenvironment{twocolentry}[2][]{
    \\onecolentry
    \\def\\secondColumn{#2}
    \\setcolumnwidth{\\fill, 4.5 cm}
    \\begin{paracol}{2}
}{
    \\switchcolumn \\raggedleft \\secondColumn
    \\end{paracol}
    \\endonecolentry
}

\\newenvironment{header}{
    \\setlength{\\topsep}{0pt}\\par\\kern\\topsep\\centering\\linespread{1.5}
}{
    \\par\\kern\\topsep
}

\\newcommand{\\AND}{\\unskip
    \\cleaders\\copy\\ANDbox\\hskip\\wd\\ANDbox
    \\ignorespaces
}
\\newsavebox\\ANDbox
\\sbox\\ANDbox{$|$}
\\let\\hrefWithoutArrow\\href

\\begin{document}
\\fontseries{l}\\selectfont

% 1. HEADER (Contact Info)
\\begin{header}
    \\fontsize{25 pt}{25 pt}\\selectfont ${candidateName}

    \\vspace{5 pt}

    \\normalsize
    ${contactInfoContent}
\\end{header}

\\vspace{5 pt - 0.3 cm}


% 2. PROFILE SUMMARY
\\section{Profile Summary}
\\begin{onecolentry}
    ${profileSummary}
\\end{onecolentry}

\\vspace{0.2 cm}

% 3. EXPERIENCE
${experienceContent ? `\\section{Experience}\n${experienceContent}` : ''}


% 4. EDUCATION
${educationContent ? `\\section{Education}\n${educationContent}` : ''}


% 5. SKILLS
${skillsContent} 


\\end{document}
`.trim();

    return latexString;
};

// ----------------------------------------------------------------------
// 2. MAIN COMPONENT LOGIC (ResumeOutput)
// ----------------------------------------------------------------------

// Component used to display the raw LaTeX string
const LatexOutput = ({ data }) => {
    const latexString = getLatexStringFromData(data);
    
    // We render the raw string inside a <pre> tag with dark theme for copy/paste visibility
    return (
        <pre className="p-4 bg-gray-900 text-green-300 border border-gray-700 rounded-lg overflow-auto max-h-[700px] text-xs font-mono whitespace-pre-wrap">
            {latexString}
        </pre>
    );
};

function ResumeOutput({ result, error }) {
    if (!result || error) {
        return null; 
    }

    const tailoredData = result; 
    
    // --- DOWNLOAD HANDLER ---
    const handleDownload = () => {
        const rawLatexContent = getLatexStringFromData(tailoredData); 
        
        const blob = new Blob([rawLatexContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        a.href = url;
        a.download = 'tailored_resume.tex'; // File name
        document.body.appendChild(a);
        a.click();
        
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    
    // --- COPY HANDLER ---
    const handleCopy = () => {
        const rawLatexContent = getLatexStringFromData(tailoredData);
        navigator.clipboard.writeText(rawLatexContent)
            .then(() => alert('LaTeX code copied to clipboard!'))
            .catch(err => console.error('Could not copy text: ', err));
    };


    return (
        <Card className="shadow-xl h-full border-green-500/50">
            <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                    <Label className="text-lg font-semibold text-green-700">Tailored Resume (LaTeX Code)</Label>
                    
                    <div className="flex space-x-2">
                        <Button onClick={handleCopy} variant="outline" size="sm">
                            Copy Code
                        </Button>
                        <Button onClick={handleDownload} size="sm">
                            Download .tex File
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                {/* Display the raw LaTeX code */}
                <LatexOutput data={tailoredData} /> 
            </CardContent>
        </Card>
    );
}

export default ResumeOutput;