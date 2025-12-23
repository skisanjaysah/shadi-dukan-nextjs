import { CustomArrowProps } from "react-slick";

const PrevArrow=({ onClick }: CustomArrowProps) =>{
  return (
    <button
      className="absolute -top-15 left-auto right-10 z-10 size-8 rounded-lg bg-white flex justify-center items-center cursor-pointer"
      onClick={onClick}
      aria-label="Previous"
    >
      <img src="/images/icons/arrow-chevron-left.svg" alt="Previous" className="w-6 h-6" />
    </button>
  );
}

export default PrevArrow
