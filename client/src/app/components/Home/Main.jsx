"use client"
import React  from 'react';
import Header from './Header';
import { Sidebar } from './Sidebar';
import Home from './Home';
import '@/app/output.css'


export default function Main() {
  return (
        <div className="flex flex-col">
<div className="h-16">
    <Header/>
</div>
  
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1">
         <Home/>
        </div>
      </div>
    
</div>

  
  )
}