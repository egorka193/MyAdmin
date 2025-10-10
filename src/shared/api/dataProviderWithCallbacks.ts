import { withLifecycleCallbacks } from "react-admin";
import { dataProvider } from "./dataProvider";
import { processDocuments } from "../../features/upload-document/lib/processDocuments";
import { processImages } from "../../features/upload-image/lib/processImages";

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
]);
