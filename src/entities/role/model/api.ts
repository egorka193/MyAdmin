import { DataProvider } from 'react-admin';
import { Role, CreateRoleData, UpdateRoleData } from './types';

export const roleApi = {
  getList: (dataProvider: DataProvider, params: any) => 
    dataProvider.getList<Role>('roles', params),
  
  getOne: (dataProvider: DataProvider, id: string) => 
    dataProvider.getOne<Role>('roles', { id }),
  
  create: (dataProvider: DataProvider, data: CreateRoleData) => 
    dataProvider.create<Role>('roles', { data }),
  
  update: (dataProvider: DataProvider, id: string, data: UpdateRoleData) => 
    dataProvider.update<Role>('roles', { id, data }),
  
  delete: (dataProvider: DataProvider, id: string) => 
    dataProvider.delete('roles', { id }),
};