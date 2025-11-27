import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Message } from "./components/Message";
import { SupportSection } from "./components/SupportSection";
import { News } from "./components/News";
import { Access } from "./components/Access";
import { Footer } from "./components/Footer";
import { NewsDetail } from "./components/NewsDetail";
import { Recruit } from "./components/Recruit";
import { RecruitDetail } from "./components/RecruitDetail";

function Home() {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden selection:bg-accent selection:text-white">
            <Header />
            <main>
                <Hero />
                <News />
                <About />
                <SupportSection />
                <Message />
                <Access />
                <Recruit />
            </main>
            <Footer />
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/news/:id" element={<NewsDetail />} />
                <Route path="/recruit" element={<RecruitDetail />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
