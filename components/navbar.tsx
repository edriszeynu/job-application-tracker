import React from 'react'
import Link from 'next/link'
import { Briefcase } from 'lucide-react'
import { Button } from './ui/button'
import { getSession } from '@/lib/auth' // signOut እዚህ ጋር አያስፈልግም ስለሆነ አጥፍቼዋለሁ
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from './ui/dropdown-menu'
import { Avatar, AvatarFallback } from './ui/avatar'
import SignOutButton from './sign-out-btn'

const Navbar = async() => {
  const session = await getSession()
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-semibold text-primary"
        >
          <Briefcase />
          Job Tracker
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-4">
         {session?.user ? (
           <>
            <Link href="/dashboard">
              <Button variant="ghost" className='text-gray-700 hover:text-black'>Dashboard</Button>
            </Link>
            
            <DropdownMenu>
              {/* እዚህ ጋር "asChild" ጨምሬያለሁ - ይህ "button inside button" ስህተትን ይፈታል */}
              <DropdownMenuTrigger asChild>
                <Button variant='ghost' className="h-10 w-10 rounded-full p-0">
                  <Avatar>
                    <AvatarFallback className='bg-primary text-white'>
                      {session.user.name[0].toLocaleUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{session.user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">{session.user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <SignOutButton/>
              </DropdownMenuContent>
            </DropdownMenu>
           </>
         ) : (
           <>
            <Link href="/sign-in">
              <Button variant="ghost">Log in</Button>
            </Link>

            <Link href="/sign-up">
              <Button>Start for free</Button>
            </Link>
           </>
         )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar