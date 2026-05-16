import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 dark:border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">
              Md. Shahariar Hafiz
            </span>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Full Stack Web Developer
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <Link
              href="https://github.com/mdshahariarhafizofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-foreground transition-colors"
            >
              <span className="sr-only">GitHub</span>
              <FaGithub className="h-6 w-6" />
            </Link>
            <Link
              href="https://linkedin.com/in/devshahariarhafiz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-foreground transition-colors"
            >
              <span className="sr-only">LinkedIn</span>
              <FaLinkedin className="h-6 w-6" />
            </Link>
            <Link
              href="mailto:shahariar.works@gmail.com"
              className="text-gray-500 hover:text-foreground transition-colors"
            >
              <span className="sr-only">Email</span>
              <Mail className="h-6 w-6" />
            </Link>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-base text-gray-400">
            &copy; {new Date().getFullYear()} Md. Shahariar Hafiz. All rights reserved.
          </p>
          <p className="text-sm text-gray-400 mt-4 md:mt-0">
            Built with Next.js, Tailwind CSS & Prisma.
          </p>
        </div>
      </div>
    </footer>
  );
}
