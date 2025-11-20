import Image from 'next/image';
import styles from './../styles/About.module.css';

const About = () => {
  return (
    <div
      className={`container px-0 sm:px-20 mx-auto sm:h-auto lg:py-10 flex flex-col md:flex-row items-center justify-around mt-12 md:mt-32 mb-7`}
    >
      <div className=" hidden lg:inline w-5/12">
        <img src="/imgs/boxes.png" className="w-fit" alt="" />
      </div>
      <div className="flex px-5 sm:px-0 flex-col w-full lg:w-6/12">
        <div className="flex gap-2 items-center self-center mb-5">
          <div
            className={`${styles.line} rotate-180 h-1 md:h-[6px] w-20 sm:w-40 flex-grow-1`}
          ></div>
          <span className="font-bold flex gap-2 text-xl sm:text-4xl lg:2xl">
            ABOUT <span className="text-bl">INT</span>
          </span>
          <div
            className={`${styles.line} h-1 md:h-[6px] w-20 sm:w-40 flex-grow-1`}
          ></div>
        </div>
        <p className="mb-1 text-dark font-bold leading-8">Who are we?</p>

        <p className="text-graytext mb-5">
          <br />
          The birth of Infinity Nourishment of technology gave rise to Transform
          your Business Digitally, As a leading website and mobile app
          development company, we offer clients delight while transforming ideas
          into efficient websites and mobile apps.
        </p>

        <p className="mb-1 text-dark font-bold leading-8">
          Why are we unique ?
        </p>
        <p className="text-graytext">
          <br />
          As a website development company, we understand that every client has
          unique needs and requirements when it comes to their online presence.
          We approach each project with a tailored and personalized strategy to
          ensure that our client&apos;s websites stand out and effectively
          represent their brand. Our team of skilled developers, designers, and
          digital marketing experts work collaboratively to create custom
          websites that are not only visually appealing but also optimized for
          user experience and search engine rankings.
        </p>
      </div>
    </div>
  );
};

export default About;
