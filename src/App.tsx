import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { TechStackBento } from './components/TechStackBento';
import { Experience } from './components/Experience';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { CvModal } from './components/CvModal';
import { AdminPortalModal } from './components/AdminPortalModal';
import { BackgroundVideo } from './components/BackgroundVideo';
import { Project } from './types';
import { PROJECTS as INITIAL_PROJECTS } from './data/portfolioData';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [projectsList, setProjectsList] = useState<Project[]>(INITIAL_PROJECTS);

  const handleOpenContact = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddProject = (newProject: Project) => {
    setProjectsList((prev) => [newProject, ...prev]);
  };

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#0A0404] text-[#f1dedd] font-['Outfit',sans-serif] selection:bg-[#E6192E] selection:text-white overflow-x-hidden">
        {/* Background Video Layer with Scroll Rhythm */}
        <BackgroundVideo />

        {/* Navigation Bar */}
        <div className="relative z-20">
          <Navbar
            onOpenContact={handleOpenContact}
            onOpenAdmin={() => setAdminModalOpen(true)}
          />
        </div>

        {/* Main Content Sections */}
        <main className="relative z-10">
          {/* Hero Section */}
          <Hero
            onOpenContact={handleOpenContact}
            onOpenCv={() => setCvModalOpen(true)}
          />

          {/* Services Section */}
          <Services />

          {/* Projects Section */}
          <Projects
            onSelectProject={(project) => setSelectedProject(project)}
          />

          {/* Tech Stack & Quote Bento */}
          <TechStackBento />

          {/* Experience & Awards */}
          <Experience />

          {/* Gallery & Workshops */}
          <Gallery />

          {/* Contact Form & Info */}
          <Contact />
        </main>

        {/* Footer */}
        <div className="relative z-10">
          <Footer onOpenAdmin={() => setAdminModalOpen(true)} />
        </div>

        {/* Interactive Modals */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CvModal
          isOpen={cvModalOpen}
          onClose={() => setCvModalOpen(false)}
        />

        <AdminPortalModal
          isOpen={adminModalOpen}
          onClose={() => setAdminModalOpen(false)}
          onAddProject={handleAddProject}
        />
      </div>
    </LanguageProvider>
  );
}
