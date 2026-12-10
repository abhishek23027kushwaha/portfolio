import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";
import projects from "@/data/projects";
import { getBlogPosts } from "@/lib/mdx";

export function GET() {
  const projectLines = projects.map((p) => {
    const source = p.github ? ` (source: ${p.github})` : "";
    return `- [${p.title}](${p.live}): ${p.category}${source}`;
  });

  const experience = EXPERIENCE.flatMap((e) => [
    `### ${e.title}, ${e.company}`,
    e.periods.map((p) => `${p.start} - ${p.end}`).join(", "),
    "",
    ...e.description.map((d) => `- ${d}`),
    "",
  ]);

  const posts = getBlogPosts().map(
    (post) => `- [${post.metadata.title}](${config.site}/blogs/${post.slug})`
  );

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    `Site: ${config.site}`,
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Experience",
    "",
    ...experience,
    "## Writing",
    "",
    `- [Blog](${config.site}/blogs)`,
    ...posts,
    `- [Resume](${config.site}/resume)`,
    "",
    "## Contact",
    "",
    `- Location: ${config.location}`,
    `- Phone: ${config.phone}`,
    `- Email: ${config.email.replace("@", "(at)")}`,
    `- Contact form: ${config.site}/#contact`,
    ...[
      config.social.github && `- GitHub: ${config.social.github}`,
      config.social.linkedin && `- LinkedIn: ${config.social.linkedin}`,
      config.social.leetcode && `- LeetCode: ${config.social.leetcode}`,
      config.social.twitter && `- X: ${config.social.twitter}`,
      config.social.instagram && `- Instagram: ${config.social.instagram}`,
    ].filter(Boolean),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
