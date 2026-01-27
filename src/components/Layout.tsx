import type { ReactNode } from "react";

import { Header } from "./header/Header";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <Header />
      <main className="container">{children}</main>
    </>
  );
};
