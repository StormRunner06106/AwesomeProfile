import { createPageMetadata } from "@/lib/site";
import data from "@/json/data.json";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = data.Projects.find((entry) => entry.slug === slug);
  if (!project) return createPageMetadata({ title: "Project not found | Lucas Huang", path: `/projects/${slug}` });
  const description = project.desc[0];
  return createPageMetadata({
    title: `${project.title} | Lucas Huang`,
    description: description.length > 190 ? description.slice(0, 190).replace(/\s+\S*$/, "") + "…" : description,
    path: `/projects/${slug}`,
  });
}

export default function ProjectLayout({ children }) {
  return children;
}
