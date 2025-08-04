"use client"
import React from 'react';
import Header from '../../Home/Header';
import { Sidebar } from '../../Home/Sidebar';
import OnionsPage from './OnionsPage';



export default function Main() {
    return (
        <div className="flex flex-col">
            <div className="h-16">
                <Header />
            </div>
            <div className="flex flex-1">
                <Sidebar/>
                <div className="flex-1">
                    <OnionsPage/>
                </div>
            </div>

        </div>


    )
}