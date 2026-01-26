import { Layout } from "./Layout";

export const HomePage = () => {
  return (
    <Layout>
      <h1 style={{ margin: "20px" }}>
        Hello {auth.userInfo?.username ? auth.userInfo?.username : "Guest!"}
      </h1>
    </Layout>
  );
};
