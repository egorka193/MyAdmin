import { Admin, Resource } from "react-admin";
import { authProvider } from "../shared/api/authProvider";
import { LoginPage } from "../pages/login/LoginPage";
import { UserList } from "../entities/users/UserList";
import { DepartmentList } from "../entities/departmens/DepartmentList.tsx";
import { DepartmentEdit } from "../entities/departmens/DepartmentEdit.tsx";
import { DepartmentCreate } from "../entities/departmens/DepartmentCreate.tsx";
import { UserEdit } from "../entities/users/UserEdit.tsx";
import { UserCreate } from "../entities/users/UserCreate.tsx";
import { dataProviderWithCallbacks } from "../shared/api/dataProviderWithCallbacks.ts";
import { RoleList } from "../entities/role/ui/RoleList.tsx";
import { RoleEdit } from "../entities/role/ui/RoleEdit.tsx";
import { RoleCreate } from "../entities/role/ui/RoleCreate.tsx";
import { UserShow } from "../entities/users/UserShow.tsx";

export const App = () => (
  <Admin
    dataProvider={dataProviderWithCallbacks}
    authProvider={authProvider}
    loginPage={LoginPage}
  >
    <Resource 
      name="departments" 
      list={DepartmentList} 
      edit={DepartmentEdit} 
      create={DepartmentCreate} 
    />
    <Resource 
      name="users" 
      list={UserList} 
      show={UserShow}
      edit={UserEdit}
      create={UserCreate}
    />
    <Resource 
      name="roles" 
      list={RoleList} 
      edit={RoleEdit}
      create={RoleCreate}
      recordRepresentation="name"
    />
  </Admin>
);