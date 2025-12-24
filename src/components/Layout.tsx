import type { ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="mx-auto max-w-7xl px-4">
      {children}
    </div>
  );
};

export default Layout;
