import Hero from "@/components/Hero";
import Content from "@/components/Content";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import About from "@/components/About";
import { getPortfolioProjects, getUsernameForDisplay } from "@/lib/github";

export default async function Home() {
  const username = getUsernameForDisplay();
  const githubUrl = `https://github.com/${username}`;
  const data = await getPortfolioProjects();

  return (
    <>
      <Hero
        githubUrl={githubUrl}
        repoCount={data.totalRepositoryCount}
        featuredCount={data.projects.length}
      />
      <Content />
      <Skills />
      <Projects projects={data.projects} githubUrl={githubUrl} hasError={Boolean(data.error)} />
      <About githubUrl={githubUrl} username={username} />
    </>
  );
}
