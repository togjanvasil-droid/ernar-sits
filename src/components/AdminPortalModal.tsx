import React, { useState } from 'react';
import { X, Shield, Plus, MessageSquare, Database, Activity, CheckCircle, Trash2 } from 'lucide-react';
import { Project } from '../types';

interface AdminPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (project: Project) => void;
}

export const AdminPortalModal: React.FC<AdminPortalModalProps> = ({ isOpen, onClose, onAddProject }) => {
  const [tab, setTab] = useState<'inbox' | 'add'>('inbox');
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState<'web' | 'ai' | 'iot' | 'ecommerce'>('web');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const mockInquiries = [
    { name: 'Alex Rivers', email: 'alex@techcorp.io', role: 'CTO', message: 'Interested in hiring you for a Next.js + OpenCV robotics dashboard project.', date: 'Today, 2:15 PM' },
    { name: 'Dr. Rahul Sharma', email: 'rahul@kmct.edu.in', role: 'Professor', message: 'Invitation to conduct an AI & ESP32-CAM workshop for 3rd year CS students.', date: 'Yesterday' },
    { name: 'Sarah Chen', email: 'sarah@pibots.in', role: 'Product Manager', message: 'Updated 3D STL file uploads for the PIBOTS chassis catalog.', date: '3 days ago' },
  ];

  if (!isOpen) return null;

  const handleAddProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;

    const newProject: Project = {
      id: `custom-${Date.now()}`,
      number: `0${Math.floor(Math.random() * 90) + 5}`,
      title: newTitle.toUpperCase(),
      category: newCategory,
      subtitle: `${newCategory.toUpperCase()} PLATFORM • SHADIN KAPPACHALI`,
      description: newDesc,
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
      tags: ['React', 'TypeScript', 'Node.js'],
      features: ['Realtime WebSocket Telemetry', 'Admin Portal Integration', 'High Performance']
    };

    onAddProject(newProject);
    setAddedSuccess(true);
    setNewTitle('');
    setNewDesc('');
    setTimeout(() => {
      setAddedSuccess(false);
      setTab('inbox');
    }, 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#1A1A1A] border-2 border-[#E6192E] max-w-4xl w-full max-h-[90vh] overflow-y-auto text-white relative animate-in fade-in zoom-in-95 duration-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 bg-[#0A0404] px-6 py-4 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Shield className="text-[#E6192E]" size={24} />
            <h3 className="font-display text-2xl text-white uppercase tracking-wider">
              SHADIN System Admin Portal
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-white/60 hover:text-white">
            <X size={22} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-[#0A0404] border border-white/5">
              <p className="font-['Outfit'] font-bold text-xs text-white/40 uppercase">Total Views</p>
              <p className="font-display text-3xl text-[#E6192E]">14,280</p>
            </div>
            <div className="p-4 bg-[#0A0404] border border-white/5">
              <p className="font-['Outfit'] font-bold text-xs text-white/40 uppercase">Inquiries</p>
              <p className="font-display text-3xl text-white">4 Active</p>
            </div>
            <div className="p-4 bg-[#0A0404] border border-white/5">
              <p className="font-['Outfit'] font-bold text-xs text-white/40 uppercase">Live Systems</p>
              <p className="font-display text-3xl text-white">4 Online</p>
            </div>
            <div className="p-4 bg-[#0A0404] border border-white/5">
              <p className="font-['Outfit'] font-bold text-xs text-white/40 uppercase">Latency</p>
              <p className="font-display text-3xl text-[#E6192E]">12ms</p>
            </div>
          </div>

          {/* Tab Switcher */}
          <div className="flex gap-4 border-b border-white/10 pb-2">
            <button
              onClick={() => setTab('inbox')}
              className={`font-display text-xl uppercase tracking-wider flex items-center gap-2 pb-2 border-b-2 transition-colors ${
                tab === 'inbox'
                  ? 'border-[#E6192E] text-[#E6192E]'
                  : 'border-transparent text-white/60 hover:text-white'
              }`}
            >
              <MessageSquare size={18} /> Direct Messages (3)
            </button>
            <button
              onClick={() => setTab('add')}
              className={`font-display text-xl uppercase tracking-wider flex items-center gap-2 pb-2 border-b-2 transition-colors ${
                tab === 'add'
                  ? 'border-[#E6192E] text-[#E6192E]'
                  : 'border-transparent text-white/60 hover:text-white'
              }`}
            >
              <Plus size={18} /> Publish New Project
            </button>
          </div>

          {tab === 'inbox' ? (
            <div className="space-y-4">
              {mockInquiries.map((inq, i) => (
                <div key={i} className="p-4 bg-[#0A0404] border-l-2 border-[#E6192E] space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-['Outfit'] font-bold text-white text-sm">{inq.name}</span>
                      <span className="text-xs text-[#E6192E] ml-2 font-mono">[{inq.role}]</span>
                      <p className="text-xs text-white/50">{inq.email}</p>
                    </div>
                    <span className="text-[10px] text-white/40 font-mono">{inq.date}</span>
                  </div>
                  <p className="font-['Outfit'] text-xs text-white/80">{inq.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <form onSubmit={handleAddProjectSubmit} className="space-y-4 bg-[#0A0404] p-6 border border-white/10">
              {addedSuccess && (
                <div className="p-3 bg-[#E6192E]/20 border border-[#E6192E] text-white text-xs font-bold uppercase flex items-center gap-2">
                  <CheckCircle size={16} /> Project published to portfolio successfully!
                </div>
              )}

              <div>
                <label className="block text-xs font-['Outfit'] font-bold text-white/40 uppercase mb-1">
                  Project Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SMART ROBOTIC ARM CONTROL"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-white/10 px-4 py-2 text-sm text-white font-['Outfit'] outline-none focus:border-[#E6192E]"
                />
              </div>

              <div>
                <label className="block text-xs font-['Outfit'] font-bold text-white/40 uppercase mb-1">
                  Category
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full bg-[#1A1A1A] border border-white/10 px-4 py-2 text-sm text-white font-['Outfit'] outline-none focus:border-[#E6192E]"
                >
                  <option value="web">Web & Platforms</option>
                  <option value="ai">AI & Vision</option>
                  <option value="iot">Embedded IoT & Robotics</option>
                  <option value="ecommerce">3D & E-Commerce</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-['Outfit'] font-bold text-white/40 uppercase mb-1">
                  Summary Description
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Brief architecture and project scope..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-white/10 px-4 py-2 text-sm text-white font-['Outfit'] outline-none focus:border-[#E6192E]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#E6192E] text-white font-display text-xl uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
              >
                PUBLISH TO PORTFOLIO →
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};
