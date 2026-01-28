import { useAuthStore } from "../stores/useAuthStore";
import { Layout } from "./Layout";

export const HomePage = () => {
  const { userInfo } = useAuthStore();

  return (
    <Layout>
      <h1 style={{ margin: "20px", textAlign: "center" }}>
        Hello {userInfo?.username ? userInfo?.username : "Guest!"}
      </h1>
    </Layout>
  );
};
