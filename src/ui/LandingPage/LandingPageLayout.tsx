import { ReactNode } from "react";
import LandingPageNavbar from "./Navbar/Navbar";
import LandingPageFooter from "./LandingPageFooter/LandingPageFooter";

interface PropTypes {
  children: ReactNode;
}

const LandingPageLayout = (props: PropTypes) => {
  const { children } = props;
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#141417]">
      <LandingPageNavbar />
      <main className="mx-auto w-full max-w-screen-xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {children}
      </main>
      <LandingPageFooter />
    </div>
  );
};

export default LandingPageLayout;
