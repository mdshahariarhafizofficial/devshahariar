"use client";

import { Plus, Edit, Trash2 } from "lucide-react";

const mockProjects = [
  { id: "1", title: "E-Commerce Dashboard", category: "Full Stack" },
  { id: "2", title: "Corporate Website", category: "WordPress" },
  { id: "3", title: "Task Management App", category: "Full Stack" },
];

export default function ManageProjects() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Manage Projects</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Add, edit, or delete your portfolio projects.</p>
        </div>
        <button className="px-4 py-2 bg-primary text-white rounded-xl flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-lg">
          <Plus size={18} /> Add Project
        </button>
      </div>

      <div className="glass rounded-3xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 text-sm">
              <th className="px-6 py-4 font-medium">Title</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockProjects.map((project) => (
              <tr key={project.id} className="border-b border-gray-200 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
                <td className="px-6 py-4 font-medium text-foreground">{project.title}</td>
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                  <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-semibold">
                    {project.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-3">
                    <button className="p-2 text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors">
                      <Edit size={18} />
                    </button>
                    <button className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
