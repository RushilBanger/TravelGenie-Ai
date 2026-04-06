"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from "@/components/ui/button";
import { SignInButton, useUser } from '@clerk/nextjs';

const menuOptions = [
    {
        name: 'Home',
        path: '/'
    },
    {
        name: 'Pricing',
        path: '/pricing'
    },
    {
        name: 'Contact us',
        path: '/contact-us'
    }
]

const Header = () => {

    const { user } = useUser();

    return (
        <div className='flex justify-between items-center p-2'>
            {/* { logo } */}
            <div className='flex gap-2 items-center'>
                <Image src={"/palm-tree-svgrepo-com.svg"} alt='logo' width={40} height={30} className='' />
                <h2 className='font-bold text-2xl'>Travel Genie</h2>
            </div>
            {/* {main content} */}
            <div className='flex gap-5 items-center'>
                {menuOptions.map((menu, index) => (
                    <Link key={index} href={menu.path}>
                        <h2 className='text-lg hover:scale-105 transition-all hover:text-primary'>{menu.name}</h2>
                    </Link>
                ))}
            </div>
            {/* {Get start button} */}
            {!user? <SignInButton mode='modal'>
            <Button className='text-xl p-5 '>Get Started</Button>
            </SignInButton>:
            <Link href={"/create-new-trip"}>
            <Button className='text-xl p-5 '>Create New Trip</Button> 
            </Link>}
            
        </div>
    )
}

export default Header
