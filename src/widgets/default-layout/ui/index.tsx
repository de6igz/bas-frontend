import { Footer } from "./footer";
import { Header } from "./header";

interface DefaultLayoutProps {
  children?: React.ReactNode;
}

export const DefaultLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-[100svh]">
      <Header />
      <div className="px-[10svw]">{children}</div>
      <div className="grow" />
      <Footer />
    </div>
  );
};
