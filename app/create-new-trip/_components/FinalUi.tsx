import { Button } from '@base-ui/react'
import { Globe2 } from 'lucide-react'
import React from 'react'

const FinalUi = ({viewTrip,disable}:any) => {
  return (
    <div className='flex flex-col items-center justify-center mt-6 p-6 bg-white rounded'>
      <Globe2 className="text-primary text-4xl animate-bounce"/>
      <h2 className='mt-3 text-lg font-semibold text-primary'>
        ✈Planning your dream trip...
      </h2>
      <p className='text-gray-500 text-sm text-center mt-1'>
        Gathering best destinations, activities, and travel details for you.
      </p>
<Button disabled={disable} onClick={viewTrip} className='mt-3 bg-primary text-white px-4 py-2 rounded-lg'>View Trip</Button>
    </div>
  )
}

export default FinalUi
