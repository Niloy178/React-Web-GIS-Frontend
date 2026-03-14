import React, { useState } from 'react'
import './Sidebar.css'
import { Outlet } from 'react-router-dom';



export const Sidebar = () => {
    const [open, setOpen] = useState(true);
    return (

        <div>
            {/* Sidebar */}
            <div className={`sidebar ${open ? "open" : ""}`}>
                    {/* Toggle Button */}
                <button
                    className={`toggleBtn ${open ? "move" : ""}`}
                    onClick={() => setOpen(!open)}
                >
                    {open ? "Close ◀" : "▶"}
                </button>
                <div className="itemss">
                
                <h3>Sidebar</h3>
                <p>Menu 1</p>
                <p>Menu 2</p>
                <p>Menu 3</p>
                </div>
            </div>



            {/* Main content */}
            <div className="content">
                
                <Outlet></Outlet>
            </div>

        </div>
    )
}
