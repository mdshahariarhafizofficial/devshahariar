import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import bcrypt from "bcryptjs";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

async function main() {
  const adminEmail = "shahariar.works@gmail.com";
  
  const existingUser = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingUser) {
    const passwordHash = await bcrypt.hash("admin123", 10);
    await prisma.user.create({
      data: {
        name: "Md. Shahariar Hafiz",
        email: adminEmail,
        passwordHash,
      },
    });
    console.log("Admin user created successfully.");
  } else {
    console.log("Admin user already exists.");
  }

  // --- Seed About Data ---
  const existingAbout = await prisma.about.findFirst();
  if (!existingAbout) {
    await prisma.about.create({
      data: {
        content: `I am a passionate Full Stack Web Developer specializing in the MERN stack and advanced WordPress solutions. I love writing clean code, designing intuitive UI/UX, and building scalable web applications. My goal is to create digital experiences that are not only functional but also visually stunning. Outside of coding, I enjoy exploring new technologies and continuously learning to improve my craft.`,
      }
    });
    console.log("About section seeded.");
  }

  // --- Seed Education Data ---
  const existingEdu = await prisma.education.findFirst();
  if (!existingEdu) {
    await prisma.education.create({
      data: {
        institution: "Barishal Polytechnic Institute",
        degree: "BSc in Computer Science & Engineering",
        yearStart: "2022",
        yearEnd: "2025",
        description: "Focusing on core computer science principles, software engineering, and web development.",
      }
    });
    console.log("Education seeded.");
  }

  // --- Seed Skills Data ---
  const skillsCount = await prisma.skill.count();
  if (skillsCount === 0) {
    const skillsToSeed = [
      { name: "React.js", category: "Frontend" },
      { name: "Next.js", category: "Frontend" },
      { name: "TypeScript", category: "Frontend" },
      { name: "Tailwind CSS", category: "Frontend" },
      { name: "Node.js", category: "Backend" },
      { name: "Express.js", category: "Backend" },
      { name: "MongoDB", category: "Database" },
      { name: "PostgreSQL", category: "Database" },
      { name: "Prisma ORM", category: "Database" },
      { name: "WordPress", category: "CMS" },
      { name: "Git", category: "Tools" },
      { name: "Firebase", category: "Tools" },
    ];
    for (const skill of skillsToSeed) {
      await prisma.skill.create({ data: skill });
    }
    console.log("Skills seeded.");
  }

  // --- Seed Projects Data ---
  const projectsCount = await prisma.project.count();
  if (projectsCount === 0) {
    const projectsToSeed = [
      {
        title: "E-Commerce Dashboard",
        description: "A full-stack admin dashboard for managing products, orders, and users.",
        tags: ["React", "Node.js", "MongoDB", "Full Stack"],
        challenges: "Implementing real-time data synchronization.",
        improvements: "Add comprehensive analytics charting."
      },
      {
        title: "Corporate Website",
        description: "A custom WordPress theme developed for a leading corporate agency.",
        tags: ["WordPress", "PHP", "Tailwind CSS", "Frontend"],
        challenges: "Ensuring cross-browser compatibility and responsive design.",
        improvements: "Optimize page load speeds."
      },
      {
        title: "Task Management App",
        description: "A productivity app with drag-and-drop functionality and real-time updates.",
        tags: ["Next.js", "Prisma", "PostgreSQL", "Full Stack"],
        challenges: "Optimizing database queries for speed.",
        improvements: "Integrate third-party calendar services."
      }
    ];
    for (const project of projectsToSeed) {
      await prisma.project.create({ data: project });
    }
    console.log("Projects seeded.");
  }

  // --- Seed Experience Data ---
  const expCount = await prisma.experience.count();
  if (expCount === 0) {
    await prisma.experience.create({
      data: {
        title: "Full Stack Developer",
        company: "Freelance",
        startDate: "2023",
        endDate: "Present",
        description: "Developed 6+ successful projects including admin dashboards and service platforms, utilizing both MERN stack and WordPress technologies.",
      }
    });
    console.log("Experience seeded.");
  }

  console.log("Database seeding completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
