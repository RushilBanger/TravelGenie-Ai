import { suggestions } from '@/app/_components/Hero'
import React from 'react'

const EmptyBoxState = ({onSelectOption}:any) => {
    return (
        <div className='mt-2'>
            <h2 className='font-bold text-2xl text-center'>Start planning new <strong className='text-primary'> Trip</strong> using AI</h2>
            <div className='flex flex-col gap-5 mt-7'>
                {suggestions.map((suggestions, index) => (
                    <div key={index}
                    onClick={()=>onSelectOption(suggestions.title)}
                    className='flex items-center gap-2 border rounded-xl p-3 cursor-pointer hover:border-primary hover:text-primary'>
                        {suggestions.icon}
                        <h2 className='text-lg'>{suggestions.title}</h2>
                    </div>
                ))}
            </div>
        </div>



    )
}

export default EmptyBoxState
