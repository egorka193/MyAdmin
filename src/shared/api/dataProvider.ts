/* eslint-disable @typescript-eslint/no-explicit-any */
import type { DataProvider, DeleteParams, GetListParams, GetManyParams, RaRecord } from "react-admin";
import { fetchWithAuth } from "./fetchWithAuth";

const API_URL = "https://internship-react-admin.purrweb.net";

export const dataProvider: DataProvider = {
  getList: async (resource, params: GetListParams) => {
    const page = params.pagination?.page ?? 1;
    const perPage = params.pagination?.perPage ?? 10;
  
    const url = `${API_URL}/${resource}?page=${page}&limit=${perPage}`;
    console.log("GET LIST URL:", url);
  
    const res = await fetchWithAuth(url);
    const json = await res.json();
  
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
    const res = await fetchWithAuth(`${API_URL}/${resource}`, {
      method: "POST",
      body: JSON.stringify(params.data),
    });
    const json = await res.json();
    return { data: json.data ?? json };
  },

  update: async (resource, params) => {
    const res = await fetchWithAuth(`${API_URL}/${resource}/${params.id}`, {
      method: "PUT",
      body: JSON.stringify(params.data),
    });
    const json = await res.json();
    return { data: json.data ?? json };
  },

  delete: async <RecordType extends RaRecord = any>(
    resource: string,
    params: DeleteParams<RecordType>
  ) => {
    await fetch(`${API_URL}/${resource}/${params.id}`, { method: "DELETE" });
    
    // приводим к нужному типу
    const data: RecordType = { id: params.id } as RecordType;
    return { data };
  },

  getMany: async (resource, params: GetManyParams) => {
    const data = await Promise.all(
      params.ids.map(id => fetchWithAuth(`${API_URL}/${resource}/${id}`).then(res => res.json()))
    );
    return { data: data.map(d => d.data ?? d) };
  },

  getManyReference: async () => ({ data: [], total: 0 }),
  updateMany: async () => ({ data: [] }),
  deleteMany: async () => ({ data: [] }),
};
