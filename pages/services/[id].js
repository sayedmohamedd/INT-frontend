import Nav from '@/Comps/Nav';
import Head from 'next/head';
import { info } from './../../public/data';
import { services } from './../../public/data';
const Details = ({ service }) => {
  return (
    <>
      <Head>
        <title>{service.title}</title>
      </Head>
      <Nav></Nav>
      <div className="md:p-20 p-3 md:mt-2 mt-0 mx-auto">
        <p className="text-center font-bold md:text-4xl text-2xl mb-10 text-dark">
          {service.title}
        </p>
        <img
          className="md:w-9/12 w-10/12 md:h-96 mx-auto mb-14 rounded-2xl"
          src={`${service.img}`}
          alt=""
        />
        <p className="text-dark text-2xl sm:text-3xl font-bold mb-5">
          Description :
        </p>
        <p className="mb-8 text-graytext ml-5 leading-9">{service.content}</p>
      </div>
    </>
  );
};

export async function getStaticPaths() {
  const data = info.services;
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
  const data = services[id];
  return {
    props: {
      service: data,
    },
  };
}

export default Details;
