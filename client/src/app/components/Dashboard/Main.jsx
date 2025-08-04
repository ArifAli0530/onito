"use client"
import React from 'react';

import Dashboard from './Dashboard';
import Header from '../Home/Header';
import { Sidebar } from '../Home/Sidebar';



export default function Main() {
    return (
        <div className="flex flex-col">
            <div className="h-16">
                <Header />
            </div>
            <div className="flex flex-1">
                <Sidebar />
                <div className="flex-1">
                    <Dashboard />
                </div>
            </div>

        </div>


    )
}