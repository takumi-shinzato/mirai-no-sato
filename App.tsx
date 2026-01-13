import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ServiceIcons } from "./components/ServiceIcons";
import { About } from "./components/About";
import { Message } from "./components/Message";
import { SupportSection } from "./components/SupportSection";
import { News } from "./components/News";
import { BlogSection } from "./components/BlogSection";
import { Access } from "./components/Access";
import { Footer } from "./components/Footer";
import { NewsDetail } from "./components/NewsDetail";

function Home() {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden selection:bg-accent selection:text-white">
            <Header />
            <main>
                <Hero />
                <ServiceIcons />
                <About />
                <Message />
                <SupportSection />
                <News />
                <BlogSection />
                <Access />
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
            </Routes>
        </BrowserRouter>
    );
}

export default App;
