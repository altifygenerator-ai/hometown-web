import PortfolioMedia from "@/components/PortfolioMedia";
type Project = { title: string; category: string; summary: string; tags: string[]; videos?: string[]; images?: string[]; live?: { url: string } };
export default function ProjectCard({ project }: { project: Project; index?: number }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-white shadow-[var(--shadow-soft)]">
      <PortfolioMedia title={project.title} url={project.live?.url} image={project.images?.[0]} video={project.videos?.[0]} showMobile />
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-xs uppercase tracking-wide text-[var(--text-soft)]">{project.category}</p>
        <h3 className="mt-2 text-xl">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-[var(--text-soft)]">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map(tag => <span key={tag} className="rounded-full border border-[var(--border-soft)] px-2 py-1 text-xs text-[var(--text-soft)]">{tag}</span>)}
        </div>
        {project.live?.url && <a href={project.live.url} target="_blank" rel="noreferrer" className="mt-5 text-sm font-medium underline underline-offset-4">Visit project ↗</a>}
      </div>
    </article>
  );
}
