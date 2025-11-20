import { IoIosArrowDroprightCircle } from 'react-icons/io';
// import styles from './../styles/Services.module.css';
import Link from 'next/link';

const Card = ({ btnContent, path = undefined, item }) => {
  return (
    <>
      {/* <div
        className={`container md:flex grid grid-cols-1 md:grid-cols-2 overflow-hidden h-auto md:h-[21rem]`}
        style={{
          boxShadow: '0px 0px 7px rgba(0, 0, 0, 0.25)',
          borderRadius: '100px',
        }}
      >
        <img
          src={item.img}
          alt=""
          // className="aspect-[5/3] sm:aspect-[2/1] md:aspect-[1/1] lg:aspect-[1/1] xl:aspect-[5/3] h-60 sm:h-60 md:h-auto "
          className="w-[70%] w-max-[70%]"
          // style={{ borderRadius: '47px' }}
        /> */}
      <div
        className={`container rounded-b-lg rounded-t-[38px] lg:rounded-[80px] ${
          item.type == 'service' ? 'md:flex' : ''
        } grid grid-cols-1 md:grid-cols-2 w-full gap-0 overflow-hidden h-auto md:h-[21.5rem]`}
        style={{
          boxShadow: '0px 0px 3px rgba(0, 0, 0, 0.25)',
        }}
      >
        {item.secondImg && (
          <>
            <div className="flex justify-center items-center">
              <img src={item.secondImg} alt="" className="hidden md:inline " />
            </div>
            <img
              src={item.img}
              alt=""
              className="inline md:hidden md:rounded-br-none aspect-[5/3] sm:aspect-[2/1] "
            />
          </>
        )}
        {!item.secondImg && (
          <img
            src={item.img}
            alt=""
            className=" md:rounded-br-none aspect-[5/3] sm:aspect-[2/1] md:aspect-[1/1] lg:aspect-[1/1] xl:aspect-[5/3] h-60 sm:h-60 md:h-auto "
          />
        )}
        {/* <img
          src={item.img}
          alt=""
          className="object-cover "
          style={{ borderRadius: '47px' }}
        /> */}
        <div
          className={`flex ${
            item.type == 'project'
              ? 'flex-col sm:flex-col sm:py-12'
              : 'flex-row sm:flex-row sm:pb-8'
          } md:flex-col py-4 px-4 sm:px-8 md:pt-8 justify-around md:space-y-2 sm:justify-between items-start sm:items-center sm:items-baseline`}
        >
          {/* <div
          className={`flex ${
            item.type == 'project'
              ? 'flex-col sm:flex-col'
              : 'flex-row sm:flex-row'
          } md:flex-col pb-4 sm:pb-8 px-4 sm:px-8 md:pt-8 justify-around md:space-y-2 sm:justify-between items-start sm:items-center sm:items-baseline object-contain`}
        > */}
          <h2
            className="font-bold text-baseline self-start sm:text-2xl lg:text-3xl leading-7"
            style={{ color: '#112020' }}
          >
            {item.title}
          </h2>
          <p className="mb-4 text-graytext hidden md:inline">
            {item.content}
            <br />
            <br />
            <br />
            <span className="hidden xl:inline">{item.description}</span>
          </p>
          <p className="text-graytext inline md:hidden self-start">
            {item.grif}
          </p>
          {item.type == 'project' && (
            <Link href={path} className="mt-1 md:mt-0 md:self-end">
              <button className="bg-dark  text-white flex items-center gap-2 w-24 lg:w-28 py-2 px-3 rounded-3xl font-semibold text-base md:text-normal ">
                {btnContent}
                <IoIosArrowDroprightCircle />
              </button>
            </Link>
          )}
          {btnContent == 'Get it' && (
            <Link href={path}>
              <button className="bg-dark text-white items-center gap-2 w-20 lg:w-28 py-2 px-3 rounded-3xl font-semibold text-base md:text-normal flex md:hidden ml-auto mr-0">
                {btnContent}
                {/* <IoIosArrowDroprightCircle /> */}
              </button>
            </Link>
          )}
        </div>
      </div>
    </>
  );
};

export default Card;
