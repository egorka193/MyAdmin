import { withLifecycleCallbacks } from 'react-admin';
import { dataProvider } from './dataProvider';
import { processImages } from './processImages';
import { processDocuments } from './processDocuments';



export const dataProviderWithCallbacks = withLifecycleCallbacks(dataProvider, [
  {
    resource: "users",
    beforeCreate: async (params) => {
      await processDocuments(params);
      await processImages(params);
      return params;
    },
    beforeUpdate: async (params) => {
      await processDocuments(params);
      await processImages(params);
      return params;
    },
  },
  {
    resource: "departments",
    beforeCreate: async (params) => {
      await processImages(params);
      return params;
    },
    beforeUpdate: async (params) => {
      await processImages(params);
      return params;
    },
  },
]);