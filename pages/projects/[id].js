import Image from 'next/image';
import Nav from '@/Comps/Nav';
import { IoIosArrowDroprightCircle } from 'react-icons/io';
import { info } from './../../public/data';
import { projects } from './../../public/data';
import Head from 'next/head';

const Details = ({ project }) => {
  return (
    <>
      <Head>
        <title>{project.title}</title>
      </Head>
      <Nav></Nav>
      <div className="md:p-20 p-3 md:mt-2 mt-0 mx-auto">
        <p className="text-center font-bold md:text-4xl text-2xl mb-10 text-dark">
          {project.title}
        </p>
        <img
          className="md:w-9/12 w-10/12 md:h-96 mx-auto mb-14"
          src={`${project.img}`}
          alt=""
        />
        <p className="text-dark text-2xl sm:text-3xl font-bold mb-5">
          Description :
        </p>
        <p className="mb-8 text-graytext ml-5 leading-9">
          {project.fullContent}
        </p>
        <p className="text-dark text-2xl sm:text-3xl font-bold mb-5">Tools :</p>
        <ul className="text-graytext flex md:gap-5 gap-2 ml-5 mb-8 text-lg items-center flex-wrap">
          {project.tools.map((tool) => (
            <li key={tool}>
              <img src={`${tool}`} alt="" />
            </li>
          ))}
        </ul>
        <button className="bg-dark text-white flex items-center mr-0 ml-auto my-auto gap-2 w-28 py-2 px-3 rounded-3xl font-semibold text-base">
          <span>VISIT IT</span>
          <IoIosArrowDroprightCircle
            style={{ backgroundColor: 'background: rgba(36, 133, 153, 0.8)' }}
          />
        </button>
      </div>
    </>
  );
};

export async function getStaticPaths() {
  const data = info.projects;
  const paths = data.map((d) => {
    return {
      params: { id: `${d['slug']}` },
    };
  });
  return {
    paths: paths,
    fallback: false,
  };
}

export async function getStaticProps(context) {
  const id = context.params.id;
  const data = projects[id];
  return {
    props: {
      project: data,
    },
  };
}

export default Details;
