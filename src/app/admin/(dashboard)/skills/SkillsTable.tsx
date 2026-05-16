"use client";

import { useState } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Skill } from "@prisma/client";
import { createSkill, deleteSkill, updateSkill } from "@/actions/skills";

export default function SkillsTable({ initialSkills }: { initialSkills: Skill[] }) {
  const [skills, setSkills] = useState(initialSkills);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", category: "", icon: "" });

  const handleOpenForm = (skill?: Skill) => {
    if (skill) {
      setEditingId(skill.id);
      setFormData({ name: skill.name, category: skill.category, icon: skill.icon || "" });
    } else {
      setEditingId(null);
      setFormData({ name: "", category: "", icon: "" });
    }
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      const res = await updateSkill(editingId, formData);
      if (res.success && res.skill) {
        setSkills(skills.map(s => s.id === editingId ? res.skill! : s));
      }
    } else {
      const res = await createSkill(formData);
      if (res.success && res.skill) {
        setSkills([res.skill, ...skills]);
      }
    }
    setIsFormOpen(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this skill?")) {
      const res = await deleteSkill(id);
      if (res.success) {
        setSkills(skills.filter(s => s.id !== id));
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Manage Skills</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Add, edit, or delete your technical skills.</p>
        </div>
        <button 
          onClick={() => handleOpenForm()}
          className="px-4 py-2 bg-primary text-white rounded-xl flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-lg"
        >
          <Plus size={18} /> Add Skill
        </button>
      </div>

      {isFormOpen && (
        <form onSubmit={handleSubmit} className="mb-8 glass p-6 rounded-3xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input 
                required 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
                className="w-full px-3 py-2 rounded-lg bg-background border border-gray-200 dark:border-gray-800" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <input 
                required 
                value={formData.category} 
                onChange={e => setFormData({...formData, category: e.target.value})} 
                className="w-full px-3 py-2 rounded-lg bg-background border border-gray-200 dark:border-gray-800" 
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setIsFormOpen(false)} className="px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg">Save</button>
          </div>
        </form>
      )}

      <div className="glass rounded-3xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 text-sm">
              <th className="px-6 py-4 font-medium">Name</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill) => (
              <tr key={skill.id} className="border-b border-gray-200 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
                <td className="px-6 py-4 font-medium text-foreground">{skill.name}</td>
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                  <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-semibold">
                    {skill.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-3">
                    <button onClick={() => handleOpenForm(skill)} className="p-2 text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => handleDelete(skill.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {skills.length === 0 && <div className="p-6 text-center text-gray-500">No skills found.</div>}
      </div>
    </div>
  );
}
