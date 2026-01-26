import { Layout } from "../../components/Layout";
import { UserInfo } from "./userInfo/UserInfo";

export const UserPage = () => {
  return <Layout>{user && <UserInfo user={user} />}</Layout>;
};
