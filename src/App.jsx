// App.jsx
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useState } from "react";

import "./App.css";
import Header from "./assets/Componants/Header.jsx";

import Hero from "./assets/Componants/Hero.jsx";


function Layout() {
    const location = useLocation();

    return (
        <>

           <Header />


            <Routes>
                <Route path="/" element={<Hero/>} />
            
            </Routes>
        </>
    );
}

function App() {
    const [count, setCount] = useState(0);

    return (
        <BrowserRouter>
            <Layout />
        </BrowserRouter>
    );
}

export default App;
