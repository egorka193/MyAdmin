
import { Admin, Resource, ListGuesser } from "react-admin";
import { dataProvider } from "../shared/api/dataProvider";
import { authProvider } from "../shared/api/authProvider";
import { LoginPage } from "../pages/login/LoginPage";
import { UserList } from "../entities/users/UserList";

export const App = () => (
  <Admin
    dataProvider={dataProvider}
    authProvider={authProvider}
    loginPage={LoginPage}
  >
    <Resource name="departments" list={ListGuesser} />
    <Resource name="users" list={UserList} />
  </Admin>
);
