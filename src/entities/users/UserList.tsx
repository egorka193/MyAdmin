import {
  ArrayField,
  ChipField,
  DataTable,
  DateField,
  EmailField,
  List,
  ReferenceField,
  SingleFieldList,
} from 'react-admin';

export const UserList = () => (
  <List>
    <DataTable>
      <DataTable.Col source="id" />
      <DataTable.Col source="createdAt">
        <DateField source="createdAt" />
      </DataTable.Col>
      <DataTable.Col source="updatedAt">
        <DateField source="updatedAt" />
      </DataTable.Col>
      <DataTable.Col source="email">
        <EmailField source="email" />
      </DataTable.Col>
      <DataTable.Col source="firstName" />
      <DataTable.Col source="lastName" />
      <DataTable.Col source="dateOfBirth">
        <DateField source="dateOfBirth" />
      </DataTable.Col>
      <DataTable.Col source="roleId">
        <ReferenceField source="roleId" reference="roles" />
      </DataTable.Col>
      <DataTable.Col source="avatarKey" />
      <DataTable.Col source="avatarUrl" />
      <DataTable.Col source="documents">
        <ArrayField source="documents">
          <SingleFieldList>
            <ChipField source="key" />
          </SingleFieldList>
        </ArrayField>
      </DataTable.Col>
      <DataTable.Col source="additionalInformation" />
    </DataTable>
  </List>
);
