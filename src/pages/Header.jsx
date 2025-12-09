import React from 'react';
import { Badge } from '@/components/ui/badge';

export default function Header(){
    
    return(
        <div className='top-0 left-0 right-0 z-50 w-full py-6 text-center'>
            <Badge variant="default" className="text-sm md:text-lg rounded-3xl px-6 py-2 m-0 shadow-2xl">Resume Optimizer</Badge>
        </div>
    )
}

