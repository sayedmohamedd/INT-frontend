import Image from 'next/image';
const Customers = () => {
  return (
    <div className="sm:container flex flex-col items-center px-10 mx-auto pb-8 my-24 sm:my-2">
      <p className="text-center font-bold text-xl md:text-2xl my-4 text-[#1c2221]">
        OUR CUSTOMERS
      </p>
      <p className="text-center font-bold text-normal md:text-lg text-[#1c2221] mb-8">
        It&apos;s great to be one of them
      </p>
      <div className="container w-max-[290px] flex flex-col lg:flex-row mt-7 md:mt-0 items-center justify-center gap-10">
        <Image
          src={require('./../public/imgs/ale_logo.png')}
          className="w-max-[350px]"
          alt=""
        />
        {/* <Image
          src={require('./../public/imgs/sleepy_logo_croped.png')}
          alt=""
          className="w-max-[300px]"
        /> */}
      </div>
    </div>
  );
};

export default Customers;
