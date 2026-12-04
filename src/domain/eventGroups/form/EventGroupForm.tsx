import { useMemo } from 'react';
import { type SimpleFormProps, TextInput, SimpleForm } from 'react-admin';
import { yupResolver } from '@hookform/resolvers/yup';

import { getEventGroupsSchema } from '../validations';
import useTranslatableContext from '../../../common/hooks/useTranslatableContext';
import TranslatableProvider from '../../../common/providers/TranslatableProvider';
import { CopyTargetFields } from '../../events/copy/CopyTargetFields';
import { Language } from '../../api/generatedTypes/graphql';

type EventGroupFormProps = Omit<SimpleFormProps, 'children'> & {
  isCopy?: boolean;
};

const EventGroupForm = (props: EventGroupFormProps) => {
  const { isCopy, ...simpleFormProps } = props;
  const resolver = useMemo(
    () => yupResolver(getEventGroupsSchema({ isCopy })),
    [isCopy]
  );
  return (
    <SimpleForm resolver={resolver} {...simpleFormProps}>
      {isCopy && <CopyTargetFields resource="event-groups" />}
      <TranslatableProvider>
        <EventGroupFormFields />
      </TranslatableProvider>
    </SimpleForm>
  );
};

const EventGroupFormFields = () => {
  const {
    selectedLanguage,
    selector: languageTabsComponent,
    getSource: translatableField,
  } = useTranslatableContext();
  return (
    <>
      {languageTabsComponent}
      <TextInput
        variant="outlined"
        source={translatableField('name')}
        label="eventGroups.fields.name.label"
        isRequired={selectedLanguage === Language.Fi}
        fullWidth
      />
      <TextInput
        variant="outlined"
        source={translatableField('shortDescription')}
        label="eventGroups.fields.shortDescription.label"
        helperText="eventGroups.fields.shortDescription.helperText"
        multiline
        fullWidth
      />
      <TextInput
        variant="outlined"
        source={translatableField('description')}
        label="eventGroups.fields.description.label"
        helperText="eventGroups.fields.description.helperText"
        multiline
        fullWidth
      />
    </>
  );
};

export default EventGroupForm;
