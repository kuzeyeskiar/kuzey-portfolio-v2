"use client";

import { useState, useEffect, useRef } from "react";
import { Upload, Plus, Save, Trash2, Video, ArrowLeft, Loader2, Image as ImageIcon, FileBadge, FolderGit2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import type { Certification } from "@/lib/certifications";

const newProjectTemplate: Project = {
  id: "",
  slug: "",
  title: "",
  category: "Motion Design",
  gridVideo: "",
  heroVideo: "",
  role: "",
  tools: "",
  client: "",
  conceptText: "",
  media: [],
};

const newCertTemplate: Certification = {
  id: "",
  title: "",
  issuer: "",
  date: new Date().getFullYear().toString(),
  image: ""
};

export default function StudioPage() {
  const [activeTab, setActiveTab] = useState<"projects" | "certifications">("projects");
  
  // Projects State
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);
  
  // Certifications State
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [selectedCertIndex, setSelectedCertIndex] = useState<number | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadTarget, setUploadTarget] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/projects").then(res => res.json()),
      fetch("/api/certifications").then(res => res.json())
    ]).then(([projectsData, certsData]) => {
      setProjects(projectsData || []);
      if (projectsData?.length > 0) setSelectedProjectIndex(0);
      
      setCertifications(certsData || []);
      if (certsData?.length > 0) setSelectedCertIndex(0);
      
      setIsLoading(false);
    }).catch(err => {
      console.error("Failed to load studio data:", err);
      setIsLoading(false);
    });
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage("");
    try {
      if (activeTab === "projects") {
        const res = await fetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(projects),
        });
        if (res.ok) setSaveMessage("Projects Saved!");
        else throw new Error("Failed");
      } else {
        const res = await fetch("/api/certifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(certifications),
        });
        if (res.ok) setSaveMessage("Certifications Saved!");
        else throw new Error("Failed");
      }
      setTimeout(() => setSaveMessage(""), 3000);
    } catch (err) {
      setSaveMessage("Error occurred.");
    }
    setIsSaving(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadTarget) return;

    try {
      setSaveMessage(`Uploading ${file.name}...`);
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      
      if (res.ok && data.url) {
        if (activeTab === "projects" && selectedProjectIndex !== null) {
          const updatedProjects = [...projects];
          if (uploadTarget === "gridVideo" || uploadTarget === "heroVideo") {
            updatedProjects[selectedProjectIndex] = { ...updatedProjects[selectedProjectIndex], [uploadTarget]: data.url };
          } else if (uploadTarget.startsWith("media-")) {
            const mediaIndex = parseInt(uploadTarget.split("-")[1]);
            const currentMedia = [...(updatedProjects[selectedProjectIndex].media || [])];
            const isVideo = !!file.name.match(/\.(mp4|webm|mov)$/i);
            currentMedia[mediaIndex] = { type: isVideo ? "video" : "image", src: data.url, span: currentMedia[mediaIndex]?.span || false };
            updatedProjects[selectedProjectIndex].media = currentMedia;
          }
          setProjects(updatedProjects);
        } else if (activeTab === "certifications" && selectedCertIndex !== null) {
           const updatedCerts = [...certifications];
           if (uploadTarget === "certImage") {
             updatedCerts[selectedCertIndex].image = data.url;
           }
           setCertifications(updatedCerts);
        }
        setSaveMessage("Upload complete!");
        setTimeout(() => setSaveMessage(""), 3000);
      } else {
        throw new Error(data.error || "Upload failed");
      }
    } catch (error) {
      setSaveMessage("Upload failed.");
      console.error(error);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const triggerUpload = (target: string) => {
    setUploadTarget(target);
    fileInputRef.current?.click();
  };

  // --- Project Helpers ---
  const currentProject = selectedProjectIndex !== null ? projects[selectedProjectIndex] : null;
  const updateCurrentProject = (field: keyof Project, value: any) => {
    if (selectedProjectIndex === null) return;
    const updated = [...projects];
    updated[selectedProjectIndex] = { ...updated[selectedProjectIndex], [field]: value };
    if (field === 'title') {
       updated[selectedProjectIndex].slug = value.toLowerCase().replace(/\s+/g, '-');
       updated[selectedProjectIndex].id = value.toLowerCase().replace(/\s+/g, '-');
    }
    setProjects(updated);
  };
  const addNewProject = () => {
    setProjects([...projects, { ...newProjectTemplate, title: "New Project " + (projects.length + 1), id: `new-${Date.now()}` }]);
    setSelectedProjectIndex(projects.length);
  };
  const deleteProject = (index: number) => {
    const updated = projects.filter((_, i) => i !== index);
    setProjects(updated);
    setSelectedProjectIndex(updated.length > 0 ? 0 : null);
  };
  const addMediaBlock = () => {
    if (selectedProjectIndex === null) return;
    const updated = [...projects];
    updated[selectedProjectIndex].media = [...(updated[selectedProjectIndex].media || []), { type: "image", src: "", span: false }];
    setProjects(updated);
  };
  const removeMediaBlock = (index: number) => {
    if (selectedProjectIndex === null) return;
    const updated = [...projects];
    updated[selectedProjectIndex].media!.splice(index, 1);
    setProjects(updated);
  };
  const toggleMediaSpan = (index: number) => {
    if (selectedProjectIndex === null) return;
    const updated = [...projects];
    updated[selectedProjectIndex].media![index].span = !updated[selectedProjectIndex].media![index].span;
    setProjects(updated);
  };

  // --- Certifications Helpers ---
  const currentCert = selectedCertIndex !== null ? certifications[selectedCertIndex] : null;
  const updateCurrentCert = (field: keyof Certification, value: any) => {
    if (selectedCertIndex === null) return;
    const updated = [...certifications];
    updated[selectedCertIndex] = { ...updated[selectedCertIndex], [field]: value };
    if (field === 'title') {
      updated[selectedCertIndex].id = value.toLowerCase().replace(/\s+/g, '-');
    }
    setCertifications(updated);
  };
  const addNewCert = () => {
    setCertifications([...certifications, { ...newCertTemplate, title: "New Certificate", id: `cert-${Date.now()}` }]);
    setSelectedCertIndex(certifications.length);
  };
  const deleteCert = (index: number) => {
    const updated = certifications.filter((_, i) => i !== index);
    setCertifications(updated);
    setSelectedCertIndex(updated.length > 0 ? 0 : null);
  };


  if (isLoading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans selection:bg-accent/30 selection:text-white">
      <input type="file" ref={fileInputRef} className="hidden" accept="video/mp4, image/png, image/jpeg, image/webp, application/pdf" onChange={handleFileUpload} />

      {/* Header */}
      <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm uppercase tracking-widest font-mono">
            <ArrowLeft size={16} /> Live Site
          </Link>
          <div className="h-6 w-px bg-white/10"></div>
          <h1 className="text-xl font-bold tracking-tighter uppercase">Studio <span className="text-accent">CMS</span></h1>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
           <button 
             onClick={() => setActiveTab('projects')}
             className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === 'projects' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
           >
             <FolderGit2 size={16} /> Projects
           </button>
           <button 
             onClick={() => setActiveTab('certifications')}
             className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === 'certifications' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
           >
             <FileBadge size={16} /> Certifications
           </button>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-sm font-mono text-gray-400">{saveMessage}</span>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 bg-accent hover:bg-accent/80 text-white px-6 py-2 rounded-full font-medium transition-colors disabled:opacity-50 shadow-[0_0_15px_rgba(168,85,247,0.4)]"
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            {isSaving ? "Saving..." : "Save Config"}
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Sidebar */}
        <aside className="w-80 border-r border-white/5 bg-[#0a0a0a] overflow-y-auto flex flex-col shrink-0 flex-shrink-0">
          <div className="p-6">
            <button 
              onClick={activeTab === 'projects' ? addNewProject : addNewCert}
              className="w-full flex items-center justify-center gap-2 border border-white/10 hover:border-accent hover:text-accent bg-white/5 rounded-xl py-3 transition-all font-medium uppercase tracking-wider text-sm"
            >
              <Plus size={16} /> Add {activeTab === 'projects' ? 'Project' : 'Certificate'}
            </button>
          </div>
          
          <div className="flex-1 px-4 pb-6 space-y-2">
            {activeTab === 'projects' 
              ? projects.map((proj, idx) => (
                <div 
                  key={proj.id || idx} 
                  className={`group flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all ${selectedProjectIndex === idx ? 'bg-accent/20 border-accent/50 text-white' : 'hover:bg-white/5 border border-transparent text-gray-400'}`}
                  style={{ border: selectedProjectIndex === idx ? '1px solid rgba(168,85,247,0.3)' : '1px solid transparent' }}
                  onClick={() => setSelectedProjectIndex(idx)}
                >
                  <div className="truncate pr-4">
                    <div className="font-semibold truncate">{proj.title || "Untitled"}</div>
                    <div className="text-xs uppercase tracking-widest font-mono mt-1 opacity-60">ID: {proj.slug || "none"}</div>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); deleteProject(idx); }} className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-all"><Trash2 size={16} /></button>
                </div>
              ))
              : certifications.map((cert, idx) => (
                <div 
                  key={cert.id || idx} 
                  className={`group flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all ${selectedCertIndex === idx ? 'bg-blue-500/20 border-blue-500/50 text-white' : 'hover:bg-white/5 border border-transparent text-gray-400'}`}
                  style={{ border: selectedCertIndex === idx ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent' }}
                  onClick={() => setSelectedCertIndex(idx)}
                >
                  <div className="truncate pr-4">
                    <div className="font-semibold truncate">{cert.title || "Untitled"}</div>
                    <div className="text-xs uppercase tracking-widest font-mono mt-1 opacity-60 text-blue-300">Issuer: {cert.issuer || "none"}</div>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); deleteCert(idx); }} className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-all"><Trash2 size={16} /></button>
                </div>
              ))
            }
          </div>
        </aside>

        {/* Editor Area */}
        <main className="flex-1 overflow-y-auto p-8 md:p-12 bg-gradient-to-b from-[#0a0a0a] to-[#050505]">
          
          {/* PROJECTS TAB */}
          {activeTab === 'projects' && (
            currentProject ? (
              <div className="max-w-4xl pb-32 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-3xl font-bold tracking-tighter mb-10 border-b border-white/10 pb-6 flex items-center gap-3"><FolderGit2 /> Edit Project Configuration</h2>
                {/* ... existing project form structure ... */}
                <div className="space-y-16">
                  {/* Media Main Covers */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold tracking-wide text-white/80 flex items-center gap-2"><Video size={18}/> Main Display Covers</h3>
                    <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <label className="text-xs uppercase tracking-widest font-mono text-gray-400">Homepage Grid Cover (Image/Video)</label>
                        <div onClick={() => triggerUpload("gridVideo")} className="border border-dashed border-white/20 rounded-2xl aspect-[4/5] bg-black/40 flex flex-col items-center justify-center cursor-pointer hover:border-accent hover:bg-accent/5 transition-all group overflow-hidden relative">
                          {currentProject.gridVideo ? (
                            <>
                              {currentProject.gridVideo.match(/\.(mp4|webm|mov)$/i) ? <video src={currentProject.gridVideo} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30" /> : <Image src={currentProject.gridVideo} alt="Grid preview" fill className="object-cover opacity-50 group-hover:opacity-30" />}
                              <div className="z-10 flex flex-col items-center gap-2 bg-black/60 px-6 py-3 rounded-full border border-white/10"><Upload size={20} className="text-accent" /><span className="text-xs font-semibold uppercase">Replace Media</span></div>
                            </>
                          ) : (
                            <div className="flex flex-col items-center gap-4 text-gray-500"><div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center"><Upload size={24} /></div><span className="font-medium tracking-wide">Upload Grid Cover</span></div>
                          )}
                        </div>
                      </div>
                      <div className="space-y-4">
                        <label className="text-xs uppercase tracking-widest font-mono text-gray-400">Detail Page Hero Cover (Image/Video)</label>
                        <div onClick={() => triggerUpload("heroVideo")} className="border border-dashed border-white/20 rounded-2xl aspect-video bg-black/40 flex flex-col items-center justify-center cursor-pointer hover:border-accent hover:bg-accent/5 transition-all group overflow-hidden relative">
                          {currentProject.heroVideo ? (
                            <>
                              {currentProject.heroVideo.match(/\.(mp4|webm|mov)$/i) ? <video src={currentProject.heroVideo} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30" /> : <Image src={currentProject.heroVideo} alt="Hero preview" fill className="object-cover opacity-50 group-hover:opacity-30" />}
                              <div className="z-10 flex flex-col items-center gap-2 bg-black/60 px-6 py-3 rounded-full border border-white/10"><Upload size={20} className="text-accent" /><span className="text-xs font-semibold uppercase">Replace Hero Media</span></div>
                            </>
                          ) : (
                            <div className="flex flex-col items-center gap-4 text-gray-500"><div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center"><Video size={24} /></div><span className="font-medium tracking-wide">Upload Hero Cover</span></div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Text Details */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold tracking-wide text-white/80 border-t border-white/10 pt-10">Project Information</h3>
                    <div className="grid grid-cols-2 gap-8">
                      <div className="col-span-2 space-y-2"><label className="text-xs uppercase tracking-widest font-mono text-gray-500">Project Title</label><input type="text" value={currentProject.title} onChange={(e) => updateCurrentProject("title", e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-2xl font-bold focus:border-accent focus:outline-none" /></div>
                      <div className="space-y-2"><label className="text-xs uppercase tracking-widest font-mono text-gray-500">Category</label><input type="text" value={currentProject.category} onChange={(e) => updateCurrentProject("category", e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:border-accent focus:outline-none" /></div>
                      <div className="space-y-2"><label className="text-xs uppercase tracking-widest font-mono text-gray-500">Your Role</label><input type="text" value={currentProject.role} onChange={(e) => updateCurrentProject("role", e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:border-accent focus:outline-none" /></div>
                      <div className="space-y-2"><label className="text-xs uppercase tracking-widest font-mono text-gray-500">Tools Used</label><input type="text" value={currentProject.tools} onChange={(e) => updateCurrentProject("tools", e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:border-accent focus:outline-none" /></div>
                      <div className="space-y-2"><label className="text-xs uppercase tracking-widest font-mono text-gray-500">Client</label><input type="text" value={currentProject.client} onChange={(e) => updateCurrentProject("client", e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:border-accent focus:outline-none" /></div>
                      <div className="col-span-2 space-y-2"><label className="text-xs uppercase tracking-widest font-mono text-gray-500">The Concept / Story</label><textarea value={currentProject.conceptText} onChange={(e) => updateCurrentProject("conceptText", e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 min-h-[200px] focus:border-accent focus:outline-none leading-relaxed" /></div>
                    </div>
                  </div>
                  {/* Gallery */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-t border-white/10 pt-10"><h3 className="text-lg font-semibold tracking-wide text-white/80"><ImageIcon size={18} className="inline mr-2"/> Detail Page Media Gallery</h3><button onClick={addMediaBlock} className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-sm"><Plus size={16} className="inline mr-1"/> Add Media Block</button></div>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      {(currentProject.media || []).map((item, idx) => (
                        <div key={idx} className={`relative group border border-dashed border-white/20 rounded-xl bg-black/40 overflow-hidden ${item.span ? 'col-span-2 aspect-video' : 'col-span-1 aspect-square'}`}>
                          {item.src ? (item.type === 'video' ? <video src={item.src} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-50" /> : <Image src={item.src} alt="Gallery item" fill className="object-cover opacity-50" />) : <div className="absolute inset-0 flex items-center justify-center text-gray-600 uppercase text-xs">Empty</div>}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                            <button onClick={() => triggerUpload(`media-${idx}`)} className="bg-accent text-white px-4 py-2 rounded-full text-xs font-semibold uppercase flex gap-2"><Upload size={14} /> Upload File</button>
                            <div className="flex gap-2">
                              <button onClick={() => toggleMediaSpan(idx)} className="bg-white/10 text-white px-3 py-1 rounded-md text-xs">{item.span ? "Make Square (Half Width)" : "Make Rect (Full Width)"}</button>
                              <button onClick={() => removeMediaBlock(idx)} className="bg-red-500/20 text-red-200 p-2 rounded-md"><Trash2 size={14} /></button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : <div className="h-full flex flex-col items-center justify-center text-gray-500"><FolderGit2 size={48} className="mb-6 opacity-20" /><p className="text-xl">Select a project to edit or create a new one.</p></div>
          )}


          {/* CERTIFICATIONS TAB */}
          {activeTab === 'certifications' && (
            currentCert ? (
              <div className="max-w-4xl pb-32 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-3xl font-bold tracking-tighter mb-10 border-b border-white/10 pb-6 flex items-center gap-3 text-blue-100"><FileBadge className="text-blue-500" /> Edit Certification Details</h2>
                
                <div className="grid grid-cols-2 gap-12">
                   {/* Left Side: Text Details */}
                   <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-mono text-gray-500">Certification Name</label>
                        <input type="text" value={currentCert.title} onChange={(e) => updateCurrentCert("title", e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-xl font-bold focus:border-blue-500 focus:outline-none transition-colors" placeholder="e.g. Generative AI Engineering" />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-mono text-gray-500">Issuer / Organization</label>
                        <input type="text" value={currentCert.issuer} onChange={(e) => updateCurrentCert("issuer", e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500 focus:outline-none transition-colors" placeholder="e.g. IBM Certified" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-mono text-gray-500">Year / Date</label>
                        <input type="text" value={currentCert.date} onChange={(e) => updateCurrentCert("date", e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500 focus:outline-none transition-colors" placeholder="e.g. 2024" />
                      </div>
                   </div>

                   {/* Right Side: Image Upload */}
                   <div className="space-y-4">
                      <label className="text-xs uppercase tracking-widest font-mono text-gray-500 flex justify-between">
                         <span>Authentic Certificate Image</span>
                         <span className="text-blue-500">(Hover-Reveal Display)</span>
                      </label>
                      <div 
                        onClick={() => triggerUpload("certImage")} 
                        className="border-2 border-dashed border-blue-500/30 rounded-2xl aspect-[4/3] bg-[#0a0f1a] flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-500/5 transition-all group overflow-hidden relative shadow-inner"
                      >
                        {currentCert.image ? (
                          <>
                            <Image src={currentCert.image} alt="Certificate preview" fill className="object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                            <div className="z-10 flex flex-col items-center gap-2 bg-black/80 backdrop-blur-sm px-6 py-3 rounded-full border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.3)] text-blue-100">
                              <Upload size={20} className="text-blue-400" />
                              <span className="text-xs font-semibold uppercase tracking-wider">Replace Certificate Image</span>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center gap-4 text-blue-600/50 group-hover:text-blue-400 transition-colors">
                            <div className="w-20 h-20 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                              <FileBadge size={32} />
                            </div>
                            <span className="font-medium tracking-wide uppercase text-sm">Upload PNG/PDF</span>
                          </div>
                        )}
                      </div>
                   </div>
                </div>
              </div>
            ) : <div className="h-full flex flex-col items-center justify-center text-gray-500"><FileBadge size={48} className="mb-6 opacity-20" /><p className="text-xl">Select a certificate to edit or add a new one.</p></div>
          )}

        </main>
      </div>
    </div>
  );
}
