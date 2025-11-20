import Image from 'next/image';
import { FaFacebookF } from 'react-icons/fa';
import { AiOutlineInstagram } from 'react-icons/ai';
import { AiOutlineLinkedin } from 'react-icons/ai';

// Styles
import styles from './../styles/Header.module.css';

const Header = () => {
  return (
    <>
      <div
        className={`${styles.header} relative sm:h-screen flex md:flex-row flex-col-reverse mx-auto md:px-10 px-2 py-8 justify-around items-center my-0 text-white`}
      >
        <video
          type="video/mp4"
          autoPlay
          muted
          loop
          // playsInline
          className="absolute left-0 top-0 z-[-1] object-cover w-full h-full"
          src="/imgs/video.mp4"
        ></video>

        {/* first */}
        <div className="hidden ml-0 mr-auto lg:flex flex-col items-center w-10 justify-center self-end font-bold">
          <div className="rotate-90 flex gap-1 mb-12">
            FOLLOW <span> US</span>
          </div>
          <div className="bg-white w-1 h-16 mb-2"></div>
          <div className=" flex flex-col gap-3 text-2xl">
            <FaFacebookF />
            <AiOutlineInstagram />
            <AiOutlineLinkedin />
          </div>
        </div>

        {/* second */}
        <div className="flex items-center w-max-8/12 md:w-1/2 pl-16">
          {' '}
          {/*md:mt-10 mt-0*/}
          {/* <Image
            src={require('./../public/imgs/square.png')}
            className="md:inline hidden"
            alt=""
          /> */}
          <div className="mt-6 md:mt-32 relative">
            <span className="text-4xl sm:text-7xl font-bold">
              Your
              <br />
              INFINITY
            </span>
            <p className="text-xl sm:text-3xl font-bold">TECHNOLOGY</p>
            <p className="md:leading-7 leading-6">
              We specialize in creating custom websites tailored to your
              specific needs, with modern designs and intuitive user interfaces.
              Our goal is to help you improve your online presence and grow your
              business.
            </p>
            <button className="font-semibold text-base my-3 bg-button px-5 py-2 rounded-3xl text-white md:ml-20 md:mt-2.5 ml-0 mt-2">
              CONTACT US
            </button>
          </div>
        </div>

        {/* third */}
        <div className="flex justify-center items-center text-3xl md:ml-20 ml-0 relative">
          <Image
            src={require('./../public/imgs/Group 4.png')}
            className="h-52 md:h-62 lg:h-72 w-56 md:w-[21rem] md:width-60 xl:width-72 mt-5 sm:mt-20 md:mt-[4.3rem]"
            alt=""
          />
          <p className="absolute text-[13px] md:text-[15px] lg:text-xl font-bold top-[45%] sm:top-[55%]">
            Infinity Nourishment of technology
          </p>
        </div>

        {/* forth */}
        <div className="items-center flex-col hidden lg:flex mr-0 ml-auto">
          <div className="bg-white rounded-full w-4 h-4 "></div>
          <div className="bg-white"></div>
          <div className="w-2 h-2 rounded-full bg-white my-[2px]"></div>
          <div className="w-2 h-2 rounded-full bg-white my-[2px]"></div>
          <div className="w-2 h-2 rounded-full bg-white my-[2px]"></div>
        </div>
      </div>
    </>
  );
};

export default Header;
