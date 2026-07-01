import { notFound } from "next/navigation";
import { getTranslations } from "@/i18n";
import { getProjectById, projects } from "@/data/portfolio";
import { ProjectDetail } from "@/components/ProjectDetail";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToProjects } from "@/components/BackToProjects";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);
  const t = getTranslations("en");

  if (!project) {
    return { title: t.projectPage.notFound };
  }

  const copy = t.projects.items[project.id];

  return {
    title: `${project.title} · Nikita Lukin`,
    description: copy?.description ?? t.meta.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) notFound();

  return (
    <>
      <Header />
      <main className="min-h-dvh pt-24 pb-16">
        <div className="mx-auto max-w-4xl px-6">
          <BackToProjects />
          <ProjectDetail project={project} />
        </div>
      </main>
      <Footer />
    </>
  );
}
