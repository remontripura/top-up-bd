import { RiFacebookFill } from "react-icons/ri";
import { FaInstagram, FaTelegram, FaWhatsapp } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import Image from "next/image";
import MainContainer from "@/shared/container/MainContainer";

const social = [
  {
    icon: <RiFacebookFill />,
    link: "https://www.facebook.com",
  },
  {
    icon: <FaInstagram />,
    link: "https://www.instagram.com",
  },
  {
    icon: <FaYoutube />,
    link: "https://www.youtube.com",
  },
  {
    icon: <MdOutlineMail />,
    link: "mailto:support@example.com",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#081149] text-white py-5">
      <MainContainer>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-5">
          <div className="space-y-4">
            <h4 className="font-semibold text-[20px]">Stay Connected</h4>
            <p className="font-[300] text-[12px] text-gray-400">
              কোন সমস্যায় পড়লে হোয়াটসঅ্যাপ এ যোগাযোগ করবেন। তাহলে দ্রুত
              সমাধান পেয়ে যাবেন।
            </p>
            <div className="flex ">
              {social.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white p-2 rounded-full border hover:ring transition-all duration-200 mr-3"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-[20px]">Our Mobile App</h4>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-[20px]">Support Center</h4>
            <div>
              <div className="w-full border p-2 rounded flex items-center gap-3">
                <div className="w-12 h-12 p-1 border-r flex items-center justify-center">
                  <FaWhatsapp className="size-8" />
                </div>
                <div>
                  <p className="md:text-[14px] text-[12px] font-[500]">
                    Help Line [9AM-12PM]
                  </p>
                  <p className="md:text-[14px] text-[12px] font-[500] text-gray-400">
                    Whatsapp Lelpline
                  </p>
                </div>
              </div>
              <div className="w-full border p-2 rounded flex items-center gap-3 mt-3">
                <div className="w-12 h-12 p-1 border-r flex items-center justify-center">
                  <FaTelegram className="size-8" />
                </div>
                <div>
                  <p className="md:text-[14px] text-[12px] font-[500]">
                    Help Line [9AM-12PM]
                  </p>
                  <p className="md:text-[14px] text-[12px] font-[500] text-gray-400">
                    Telegram Support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MainContainer>
      <div className="mt-4 border-t border-t-gray-400">
        <p className="text-center dark:text-white text-[14px] text-[var(--custom-orange)] mt-6">
          &copy; topupbd Bangladesh {currentYear}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
