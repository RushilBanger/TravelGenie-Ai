"use client"
import { Textarea } from '@/components/ui/textarea'
import { Content } from 'next/font/google'
import React from 'react'
import { Button } from '@/components/ui/button'
import { IconArrowUp, IconSend } from '@tabler/icons-react'
import { Globe2, Landmark, Plane, Send } from 'lucide-react';
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"
import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'


export const suggestions = [
    {
        title: "Create new trip",
        icon: <Globe2 className="text-blue-400 h-5 w-5" />
    },
    {
        title: "Inspire me where to go",
        icon: <Plane className="text-green-500 h-5 w-5" />
    },
    {
        title: "Discover hidden gems",
        icon: <Landmark className="text-orange-500 h-5 w-5" />
    },
    {
        title: "Adventure Destination",
        icon: <Globe2 className="text-yellow-600 h-5 w-5" />
    }
]
function Hero ()  {

    const { user } = useUser();
    const router = useRouter();
    const onSend = () => {
        if (!user) {
            router.push('/sign-in')
            return;
        }
        //Navigate to create trip planner web page
        router.push('create-new-trip')
    }

    return (
        <div className='mt-24 flex items-center justify-center'>
            {/* Content */}
            <div className='max-w-3xl w-full text-center space-y-5'>
                <h1 className='text-xl md:text-5xl font-bold'>Hey Welcome to <span className='text-primary'>Travel Genie</span></h1>
                <p className='text-lg'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo, illo?</p>
                {/* {input box} */}
                <div>
                    <div className='border rounded-2xl p-4 relative'>
                        <Textarea placeholder='Create your itenerary' className='w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none' />
                        <Button size={'icon'} className='absolute bottom-6 right-6' onClick={() => onSend()}>
                            <Send className='h-5 w-5' />
                        </Button>
                    </div>
                </div>
                {/* {suggestion} */}
                <div className='flex gap-5'>
                    {suggestions.map((suggestions, index) => (
                        <div key={index} className='flex items-center gap-2 border rounded-full p-2 cursor-pointer hover:bg-primary hover:text-white'>
                            {suggestions.icon}
                            <h2 className='text-xs'>{suggestions.title}</h2>
                        </div>
                    ))}
                </div>
                {/* {video} */}
                <HeroVideoDialog
                    className="block dark:hidden"
                    animationStyle="from-center"
                    //   videoSrc="https://www.example.com/dummy-video"
                    videoSrc="https://youtu.be/FWuEGWeTRu8"
                    thumbnailSrc="https://mma.prnewswire.com/media/2401528/1_MindtripProduct.jpg?p=facebook"
                    thumbnailAlt="Dummy Video Thumbnail"
                />
            </div>
        </div>
    )
}

export default Hero
