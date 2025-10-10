import { Avatar, Chip } from "@mui/material";
import {
  ArrayField,
  DateField,
  EmailField,
  FunctionField,
  Show,
  SimpleShowLayout,
  SingleFieldList,
  TextField,
} from "react-admin";

export const UserShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <FunctionField
          label="Avatar"
          render={(record) => (
            <Avatar
              src={record.avatarUrl}
              alt={record.firstName}
              sx={{ width: 100, height: 100 }}
            />
          )}
        />
        <TextField source="id" />
        <TextField source="firstName" />
        <TextField source="lastName" />
        <EmailField source="email" />
        <TextField source="additionalInformation" />
        <DateField source="dateOfBirth" />
        <DateField source="createdAt" />
        <ArrayField source="documents" label="Documents">
          <SingleFieldList>
            <FunctionField
              render={(document) => {
                return (
                  <Chip
                    label={document.key}
                    clickable
                    variant="outlined"
                    sx={{ margin: 0.5 }}
                    onClick={() => window.open(document.url)}
                  />
                );
              }}
            />
          </SingleFieldList>
        </ArrayField>
      </SimpleShowLayout>
    </Show>
  );
};
