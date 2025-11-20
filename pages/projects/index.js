import Card from '@/Comps/Card';
import Nav from '@/Comps/Nav';
import Head from 'next/head';
import { info } from './../../public/data';
const Projects = ({ projects }) => {
  return (
    <>
      <Head>
        <title>Projects</title>
      </Head>
      <Nav />
      <div className="container mx-auto px-0 sm:px-20 overflow-hidden sm:overflow-auto">
        <p className="text-center font-semibold text-3xl my-5 text-[#112020]">
          Part of Our Projects
        </p>

        <div className="container py-5 sm:py-20 flex flex-col items-center my-4 sm:my-10 gap-12">
          {projects.map((project) => (
            <Card
              key={project['slug']}
              btnContent="MORE"
              path={`/projects/${project['slug']}`}
              item={project}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export async function getStaticProps() {
  const data = info.projects;

  return {
    props: {
      projects: data,
    },
  };
}

export default Projects;
