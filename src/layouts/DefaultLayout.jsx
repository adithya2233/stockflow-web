import React from 'react'

import TopNav from '../components/top-nav/TopNav'
import SideBar from '../components/sidebar/SideBar'

import { sidebarNavSM,sidebarProfileSM,sidebarHeaderSM } from '@/data/sidebar/sidebar_nav_sm'

function DefaultLayout({children}) {
  return (
    <div className='flex flex-row min-h-screen'>
        <SideBar nav={sidebarNavSM} profile={sidebarProfileSM} header={sidebarHeaderSM}/>
      <div className='flex-1 bg-gray-1 00'>
        <TopNav/>
        <div className='p-6'>{children}</div>
      </div>
    </div>
  )
}

export default DefaultLayout