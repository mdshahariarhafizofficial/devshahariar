"use client";

import { useState } from "react";
import { Plus, Edit, Trash2, ExternalLink } from "lucide-react";
import { Project } from "@prisma/client";
import { createProject, deleteProject, updateProject } from "@/actions/projects";
import { UploadButton } from "@/lib/uploadthing";

export default function ProjectsTable({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState(initialProjects);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const defaultForm = {
    title: "", description: "", image: "", liveUrl: "", githubUrl: "", challenges: "", improvements: "", tags: ""
  };
  const [formData, setFormData] = useState(defaultForm);

  const handleOpenForm = (project?: Project) => {
    if (project) {
      setEditingId(project.id);
      setFormData({
        title: project.title,
        description: project.description,
        image: project.image || "",
        liveUrl: project.liveUrl || "",
        githubUrl: project.githubUrl || "",
        challenges: project.challenges || "",
        improvements: project.improvements || "",
        tags: project.tags.join(", "),
      });
    } else {
      setEditingId(null);
      setFormData(defaultForm);
    }
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formData,
      tags: formData.tags.split(",").map(t => t.trim()).filter(Boolean)
    };

    if (editingId) {
      const res = await updateProject(editingId, payload);
      if (res.success && res.project) {
        setProjects(projects.map(p => p.id === editingId ? res.project! : p));
      }
    } else {
      const res = await createProject(payload);
      if (res.success && res.project) {
        setProjects([res.project, ...projects]);
      }
    }
    setIsFormOpen(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      const res = await deleteProject(id);
      if (res.success) {
        setProjects(projects.filter(p => p.id !== id));
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Manage Projects</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Add, edit, or delete your portfolio projects.</p>
        </div>
        <button 
          onClick={() => handleOpenForm()}
          className="px-4 py-2 bg-primary text-white rounded-xl flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-lg"
        >
          <Plus size={18} /> Add Project
        </button>
      </div>

      {isFormOpen && (
        <form onSubmit={handleSubmit} className="mb-8 glass p-6 rounded-3xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title *</label>
              <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-background border border-gray-200 dark:border-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Tags (comma separated) *</label>
              <input required value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-background border border-gray-200 dark:border-gray-800" placeholder="React, Node.js, Next.js" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Description *</label>
              <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-background border border-gray-200 dark:border-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Live URL</label>
              <input value={formData.liveUrl} onChange={e => setFormData({...formData, liveUrl: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-background border border-gray-200 dark:border-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">GitHub URL</label>
              <input value={formData.githubUrl} onChange={e => setFormData({...formData, githubUrl: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-background border border-gray-200 dark:border-gray-800" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Image Upload</label>
              <div className="flex items-center gap-4">
                <UploadButton
                  endpoint="imageUploader"
                  onClientUploadComplete={(res) => {
                    if (res && res.length > 0) {
                      setFormData({...formData, image: res[0].url});
                      alert("Upload Completed");
                    }
                  }}
                  onUploadError={(error: Error) => {
                    alert(`ERROR! ${error.message}`);
                  }}
                />
                {formData.image && <span className="text-sm text-green-500">Image uploaded!</span>}
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={() => setIsFormOpen(false)} className="px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg">Save Project</button>
          </div>
        </form>
      )}

      <div className="glass rounded-3xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 text-sm">
              <th className="px-6 py-4 font-medium">Title</th>
              <th className="px-6 py-4 font-medium">Tags</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id} className="border-b border-gray-200 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
                <td className="px-6 py-4 font-medium text-foreground">{project.title}</td>
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                  <div className="flex flex-wrap gap-1">
                    {project.tags.slice(0,3).map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-[10px] font-semibold">{tag}</span>
                    ))}
                    {project.tags.length > 3 && <span className="px-2 py-0.5 text-[10px] text-gray-400">+{project.tags.length - 3}</span>}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleOpenForm(project)} className="p-2 text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => handleDelete(project.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {projects.length === 0 && <div className="p-6 text-center text-gray-500">No projects found.</div>}
      </div>
    </div>
  );
}
