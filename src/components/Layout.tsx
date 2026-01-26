import { Header } from "./header/Header";

export const Layout = () => {
  return (
    <>
      <Header />
      <main className="container">
        <slot></slot>
      </main>
    </>
  );
};
