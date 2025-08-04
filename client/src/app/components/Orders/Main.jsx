"use client"
import React from 'react';

import Orders from './Orders';
import { Sidebar } from '../Home/Sidebar';
import Header from '../Home/Header';

export default function Main() {
    return (
        <div className="flex flex-col">
            <div className="h-16">
                <Header/>
            </div>
            <div className="flex flex-1">
                <Sidebar/>
                <div className="flex-1">
                    <Orders/>
                </div>
            </div>

        </div>


    )
}