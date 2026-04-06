"use client"
import axios from 'axios'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Axis3DIcon, Loader, LoaderIcon, Send } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Content } from 'next/font/google'
import EmptyBoxState from './EmptyBoxState'
import { components } from '@/convex/_generated/api'
import GroupSizeUI from './GroupSizeUI'
import BudgetUi from './BudgetUi'
import FinalUi from './FinalUi'
import SelectDays from './SelectDaysUi'

// import TravelDaysUI from './SelectDaysUi'



type Message = {
    role: string,
    content: string,
    ui?: string
}

export type TripInfo={
    budget:string,
    destination:string,
    duration:string,
    group_size:string,
    origin:string,
    hotels: any,
    itinerary:any

}


function ChatBox() {

    const [messages, setMessages] = useState<Message[]>([]);
    const [userInput, setUserInput] = useState<string>()
    const [loading, setLoading] = useState(false)
    const [isFinal, setIsFinal] = useState(false)
    const [tripDetail, setTripDetail] = useState<TripInfo>()
    const onSend = async () => {
        if (!userInput?.trim()) return;
        setLoading(true)
        setUserInput('');
        const newMsg: Message = {
            role: 'user',
            content: userInput ?? " "
        }

        setMessages((prev: Message[]) => [...prev, newMsg])

        const result = await axios.post('api/aimodel', {
            messages: [...messages, newMsg],
            isFinal: isFinal
        });
        console.log("TRIP", result.data);

        !isFinal && setMessages((prev: Message[]) => [...prev, {
            role: 'assistant',
            content: result?.data?.resp,
            ui: result?.data?.ui
        }])


        if(isFinal){
setTripDetail(result?.data?.trip_plan);
        }

        setLoading(false)
    }

    const RenderGenerativeUI = (ui: string) => {
        if (ui == 'budget') {
            //budget ui compponent
            return <BudgetUi onSelectedOption={(v: string) => { setUserInput(v); onSend() }} />
        } else if (ui == 'groupSize') {
            // Group Size UI component
            return <GroupSizeUI onSelectedOption={(v: string) => { setUserInput(v); onSend() }} />
        } else if (ui == 'TripDuration') {
            // travel days
            return <SelectDays onSelectedOption={(v: string) => { setUserInput(v); onSend() }} />

        } else if (ui == 'Final') {
            // final
            return <FinalUi viewTrip={() => console.log} 
            disable={!tripDetail}/>

        }
        return null
    }

    useEffect(() => {
        const lastMsg = messages[messages.length - 1]
        if (lastMsg?.ui == 'Final') {
            setIsFinal(true)
            setUserInput('Ok, Great')
        }
    }, [messages])

    useEffect(() => {
        if (isFinal && userInput) {
            onSend()
        }
    }, [isFinal])


    return (
        <div className='h-[85vh] flex flex-col'>
            {messages?.length == 0 &&
                <EmptyBoxState onSelectOption={(v: string) => { setUserInput(v); onSend() }} />
            }
            {/* Display messages */}
            <section className='flex-1 overflow-y-auto p-4'>
                {messages.map((msg: Message, index) => (
                    msg.role == 'user' ?
                        <div className='flex justify-end mt-2' key={index}>
                            <div className='max-w-lg bg-primary text-white px-4 py-2 rounded-lg'>
                                {msg.content}
                            </div>
                        </div> :
                        <div className='flex justify-start mt-2' key={index}>
                            <div className='max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg'>
                                {msg.content}
                                {RenderGenerativeUI(msg.ui ?? "")}
                            </div>
                        </div>
                ))}

                {loading && <div className='flex justify-start mt-2' >
                    <div className='max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg'>
                        <Loader className='animate-spin' />
                    </div>
                </div>}


            </section>
            {/* user input */}
            <section>
                <div className='border rounded-2xl p-4 relative'>
                    <Textarea placeholder='Create your itenerary' className='w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none ' onChange={(event) => setUserInput(event.target.value)} value={userInput} />
                    <Button className='absolute bottom-6 right-6' onClick={() => onSend()}>
                        <Send className='h-4 w-4' />
                    </Button>
                </div>
            </section>
        </div>
    )
}

export default ChatBox
