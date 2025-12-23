import { CustomArrowProps } from "react-slick";

const NextArrow=({ onClick }: CustomArrowProps) =>{
  return (
    <button
      className="absolute -top-15 right-0 z-10 size-8 rounded-lg bg-white flex justify-center items-center cursor-pointer"
      onClick={onClick}
    >
      <img src="/images/icons/arrow-chevron-right.svg" className="w-6 h-6" />
    </button>
  );
}

export default NextArrow
