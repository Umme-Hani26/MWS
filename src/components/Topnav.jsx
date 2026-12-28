import Container from "./Container";
import { FiChevronDown } from "react-icons/fi";

const Topnav = () => {
  return (
    <div className="bg-[#013F8C] text-white">
      <Container>
        <div className="min-h-10 flex items-center justify-between gap-3 py-2">
          {/* Promo Text */}
          <div className="flex-1 text-center">
            <p className="text-[10px] sm:text-xs md:text-sm text-white font-medium tracking-wide">
              FIRST TIME SHOPPING WITH MWS? GET 10% OFF YOUR FIRST ORDER!
              <span className="font-bold ml-1">USE CODE: FIRST</span>
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Topnav;
