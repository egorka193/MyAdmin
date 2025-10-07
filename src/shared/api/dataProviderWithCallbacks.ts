// shared/api/dataProviderWithCallbacks.ts
import { withLifecycleCallbacks } from 'react-admin';
import { dataProvider } from './dataProvider';
import { processImages } from './processImages';
import { processDocuments } from './processDocuments';



export const dataProviderWithCallbacks = withLifecycleCallbacks(dataProvider, [
  {
    resource: "users",
    beforeCreate: async (params) => {
      console.log('🔄 Before create user:', params);
      await processDocuments(params);
      await processImages(params);
      return params;
    },
    beforeUpdate: async (params) => {
      console.log('🔄 Before update user:', params);
      await processDocuments(params);
      await processImages(params);
      return params;
    },
  },
  {
    resource: "departments",
    beforeCreate: async (params) => {
      console.log('🔄 Before create department:', params);
      await processImages(params);
      return params;
    },
    beforeUpdate: async (params) => {
      console.log('🔄 Before update department:', params);
      await processImages(params);
      return params;
    },
  },
]);