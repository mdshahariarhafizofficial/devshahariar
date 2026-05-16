"use client";

import { useSession } from "next-auth/react";
import { Briefcase, Code2, GraduationCap } from "lucide-react";
import Link from "next/link";

export default function DashboardHome() {
  const { data: session } = useSession();

  const stats = [
    { name: "Total Projects", value: "3", icon: Briefcase, color: "text-blue-500", bg: "bg-blue-500/10", href: "/admin/projects" },
    { name: "Skills Listed", value: "15", icon: Code2, color: "text-purple-500", bg: "bg-purple-500/10", href: "/admin/skills" },
    { name: "Education Entries", value: "1", icon: GraduationCap, color: "text-green-500", bg: "bg-green-500/10", href: "/admin/education" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {session?.user?.name || "Admin"}!</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-10">Here&apos;s an overview of your portfolio content.</p>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {stats.map((stat) => (
          <div key={stat.name} className="glass p-6 rounded-3xl flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{stat.name}</p>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            </div>
            <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={28} />
            </div>
          </div>
        ))}
      </div>

      <div className="glass p-8 rounded-3xl">
        <h2 className="text-xl font-bold text-foreground mb-6">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link href="/admin/projects" className="px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-blue-600 transition-colors shadow-lg">
            Manage Projects
          </Link>
          <Link href="/admin/skills" className="px-6 py-3 rounded-xl glass font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            Manage Skills
          </Link>
        </div>
      </div>
    </div>
  );
}
