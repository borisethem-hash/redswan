import { AboutTabs } from "@/components/layout/AboutTabs";

export default function AboutLayout({ children }) {
  return (
    <>
      <AboutTabs />
      {children}
    </>
  );
}
