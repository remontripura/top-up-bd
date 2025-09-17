import MainContainer from "@/shared/container/MainContainer";
import Image from "next/image";
import Link from "next/link";

const HomeProduct = () => {
  const products = Array.from({ length: 9 });

  return (
    <section className="py-8">
      <MainContainer>
        <h6 className="text-second text-[20px] font-[600] text-center mb-6">
          FREE FIRE TOPUP
        </h6>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-5">
          {products.map((_, index) => (
            <Link key={index} href={`/topup/${index}`}>
              <div className="flex flex-col gap-1 items-center justify-center rounded group">
                <Image
                  className="size-20 group-hover:scale-95 duration-300 rounded-md hover:scale-105"
                  src="https://play-lh.googleusercontent.com/GBaWlaevq4CA0xN13QYlIseEmL2inzVEx9z3HBBJPNbIQmlZLgA9lj-pfbY4h3XVa5Xvuns3ORaWSEvk8IbSDyQ"
                  alt="img"
                  width={500}
                  height={500}
                />
                <p className="text-[14px] font-semibold text-second">
                  Free fire dimond
                </p>
              </div>
            </Link>
          ))}
        </div>
      </MainContainer>
    </section>
  );
};

export default HomeProduct;
