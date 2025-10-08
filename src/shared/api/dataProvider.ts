/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { DataProvider, DeleteParams, GetListParams, GetManyParams, RaRecord } from "react-admin";
import { fetchWithAuth } from "./fetchWithAuth";

const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  throw new Error('VITE_API_URL is not defined in environment variables');
}

export const dataProvider: DataProvider = {
  getList: async (resource, params: GetListParams) => {
    const page = params.pagination?.page ?? 1;
    const perPage = params.pagination?.perPage ?? 10;
    
    let url = `${API_URL}/${resource}?page=${page}&limit=${perPage}`;
    
    if (params.filter) {
      Object.keys(params.filter).forEach(key => {
        if (params.filter[key]) {
          if (key === 'roleId') {
            url += `&roleName=${encodeURIComponent(params.filter[key])}`;
          } 
          else if (key === 'q') {
            url += `&firstName=${encodeURIComponent(params.filter[key])}`;
          }
        }
      });
    }
    
    const res = await fetchWithAuth(url);
    
    let responseText = '';
    if (resource === 'permissions') {
      responseText = await res.text();
    }
    
    const json = resource === 'permissions' ? JSON.parse(responseText) : await res.json();
    
    return {
      data: json.data ?? json,
      total: json.meta?.total ?? (json.data?.length ?? json.length ?? 0),
    };
  },

  getOne: async (resource, params) => {
    const res = await fetchWithAuth(`${API_URL}/${resource}/${params.id}`);
    const json = await res.json();
    return { data: json.data ?? json };
  },

  create: async (resource, params) => {
    const cleanData = { ...params.data };
    
    delete cleanData.avatar;
    delete cleanData.documents;
    delete cleanData.avatarUrl;
    delete cleanData.imageUrl;
    delete cleanData.imageKey;
    
    if (resource === 'users') {
      delete cleanData.role;
      delete cleanData.department;
    }

    if (resource === 'roles' && cleanData.rights) {
      cleanData.rights = cleanData.rights.map((right: string) => ({
        name: right
      }));
    }
    
    
    const res = await fetchWithAuth(`${API_URL}/${resource}`, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cleanData),
    });
    
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Create failed: ${res.status} - ${errorText}`);
    }
    
    const json = await res.json();
    return { data: json.data ?? json };
  },

  update: async (resource, params) => {

    let cleanData;
    
    if (resource === 'departments') {
      const { 
        id, 
        createdAt, 
        updatedAt, 
        avatarUrl, 
        imageUrl,
        ...rest 
      } = params.data;
      void id, void createdAt, void updatedAt, void avatarUrl, void imageUrl; 
      cleanData = rest;
    } else if (resource === 'users') {
      const { 
        id, 
        createdAt, 
        updatedAt, 
        avatarUrl,
        role,
        department,
        ...rest 
      } = params.data;
      void id, void createdAt, void updatedAt, void avatarUrl, void role, void department;
      cleanData = rest;
    } else {
      const { id, createdAt, updatedAt, ...rest } = params.data;
      void id, void createdAt, void updatedAt;
      cleanData = rest;
    }

    if (resource === 'roles' && cleanData.rights) {
      cleanData.rights = cleanData.rights.map((right: string) => ({
        name: right
      }));
    }
    
    const res = await fetchWithAuth(`${API_URL}/${resource}/${params.id}`, {
      method: "PATCH",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cleanData),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Update failed: ${res.status} - ${errorText}`);
    }

    const json = await res.json();
    return { data: json.data ?? json };
  },

  delete: async <RecordType extends RaRecord = any>(
    resource: string,
    params: DeleteParams<RecordType>
  ) => {
    await fetchWithAuth(`${API_URL}/${resource}/${params.id}`, { 
      method: "DELETE" 
    });
    
    const data: RecordType = { id: params.id } as RecordType;
    return { data };
  },

  getMany: async (resource, params: GetManyParams) => {
    const data = await Promise.all(
      params.ids.map(id => 
        fetchWithAuth(`${API_URL}/${resource}/${id}`).then(res => res.json())
      )
    );
    return { data: data.map(d => d.data ?? d) };
  },

  getManyReference: async () => ({ data: [], total: 0 }),
  updateMany: async () => ({ data: [] }),
  deleteMany: async () => ({ data: [] }),
};