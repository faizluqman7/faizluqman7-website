import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { ThemeProvider } from './context/ThemeContext';
import HeroSection from './components/HeroSection';
import AboutSection from "./components/About.tsx";
import TechSection from "./components/Tech.tsx";
import ProjectsSection from "./components/ProjectsSection.tsx";
import Contact from "./components/Contact.tsx";
import ThreeBackground from "./components/ThreeBackground.tsx";
import NavBar from "./components/NavBar.tsx";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import WorkExperience from "./components/WorkExperience.tsx";
import InteractiveGraph from "./components/InteractiveGraph.tsx";
import ErrorBoundary from "./components/ErrorBoundary.tsx";

gsap.registerPlugin(ScrollTrigger);

function App() {
    const [graphOpen, setGraphOpen] = useState(false);

    useEffect(() => {
        gsap.utils.toArray<HTMLElement>(".section").forEach((section) => {
            gsap.fromTo(
                section,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                    },
                }
            );
        });
    }, []);

    return (
        <ThemeProvider>
            <main className="fullpage-container">
                <NavBar />
                <ErrorBoundary>
                    <ThreeBackground />
                </ErrorBoundary>
                <HeroSection onOpenGraph={() => setGraphOpen(true)} />
                <AboutSection />
                <TechSection />
                <WorkExperience />
                <ProjectsSection />
                <Contact />

                {/* Interactive Graph Overlay */}
                <ErrorBoundary>
                    <InteractiveGraph
                        isOpen={graphOpen}
                        onClose={() => setGraphOpen(false)}
                    />
                </ErrorBoundary>
            </main>
        </ThemeProvider>
    );
}

export default App;

