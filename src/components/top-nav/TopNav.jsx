import React from 'react'

import { useNavigate } from 'react-router-dom'

import {Button} from '../ui/button'

function TopNav() {
    const navigate = useNavigate()
  return (
    <div className='sticky top-0 z-50 flex justify-between items-center h-16 bg-background border-b border-border px-6 hover:cursor-pointer'>
        <div className='font-semibold text-foreground' onClick={() => navigate('/')}>
            StackFlow
        </div>
        <Button onClick={() => navigate('/login')}>Login</Button>
    </div>
  )
}

export default TopNav