import Head from 'next/head';
import Card from '@/Comps/Card';
import Nav from '@/Comps/Nav';
import { info } from './../../public/data';
const Services = ({ services }) => {
  return (
    <>
      <Head>
        <title>Services</title>
      </Head>
      <Nav />
      <div className="container mx-auto px-0 sm:px-20 md:px-10 lg:px-0 overflow-hidden sm:overflow-auto">
        <p className="text-center font-bold text-4xl my-3 text-[#112020]">
          Our Service
        </p>
        <p className="text-center font-medium text-2xl text-[#232324]">
          Let us do that for you
        </p>

        {/* services */}
        <div className="flex lg:px-14 sm:py-6 py-12 flex-col items-center my-4 sm:my-10 gap-16">
          {services.map((service) => (
            <Card
              key={service.slug}
              btnContent="Get it"
              path={`/services/${service['slug']}`}
              item={service}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export async function getStaticProps() {
  const data = info.services;

  return {
    props: {
      services: data,
    },
  };
}

export default Services;
