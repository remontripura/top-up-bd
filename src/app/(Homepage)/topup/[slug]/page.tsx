import Image from "next/image";
import PaymentSelection from "./PaymentSelection";
import MainContainer from "@/shared/container/MainContainer";

const TopUpPage = () => {
  return (
    <MainContainer className="space-y-4">
      {/* Game Info */}
      <section className="p-2 border border-gray-400 rounded-xl flex items-center gap-3 flex-wrap sm:flex-nowrap">
        <Image
          className="w-16 h-16 rounded-lg object-cover"
          src="https://play-lh.googleusercontent.com/GBaWlaevq4CA0xN13QYlIseEmL2inzVEx9z3HBBJPNbIQmlZLgA9lj-pfbY4h3XVa5Xvuns3ORaWSEvk8IbSDyQ"
          alt="img"
          width={500}
          height={500}
        />
        <div>
          <h4 className="font-medium text-lg">Weekly Lite (Bd Server)</h4>
          <p className="text-gray-400 text-sm">Game / Top up</p>
        </div>
      </section>

      {/* Recharge + Account Info */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Recharge Options */}
        <div className="bg-white p-3 rounded-md lg:col-span-8">
          <h6 className="mb-5 font-semibold text-main">Select Recharge</h6>
          <div className="grid grid-cols-3 md:grid-cols-4 md:gap-5 gap-3">
            {Array.from({ length: 14 }).map((_, index) => (
              <div
                key={index}
                className="border border-gray-400 md:p-3 p-2 rounded-lg flex items-center justify-between text-sm sm:text-base"
              >
                <p className="md:text-[14px] text-[12px] truncate">3 Days evo access</p>
                <p className="md:text-[14px] text-[12px] text-yellow-500 text-nowrap">70 Tk</p>
              </div>
            ))}
          </div>
        </div>

        {/* Account Info */}
        <div className="bg-white p-3 rounded-md lg:col-span-4">
          <h6 className="mb-5 font-semibold text-main">Account Info</h6>
          <PaymentSelection />
        </div>
      </section>

      {/* Description */}
      <section className="bg-white mt-5 p-3 rounded-lg">
        <h6 className="mb-5 font-semibold text-main">Description</h6>
        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
          Free Fire is one of the most popular battle royale games in the world,
          offering fast-paced survival action on mobile devices...
          {/* rest of description */}
        </p>
      </section>
    </MainContainer>
  );
};

export default TopUpPage;
