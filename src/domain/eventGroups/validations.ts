import * as yup from 'yup';

import { Language } from '../api/generatedTypes/graphql';

export const getEventGroupsTranslatedFieldsSchema = (lang: Language) =>
  yup.object().shape({
    name:
      lang === Language.Fi
        ? yup.string().required('eventGroups.translations.FI.name.required')
        : yup.string().nullable().optional(),
    description: yup.string().nullable(),
    shortDescription: yup
      .string()
      .nullable()
      .max(140, { message: 'ra.validation.maxLength', args: { max: 140 } }),
  });

export const getEventGroupsSchema = ({
  isCopy = false,
}: { isCopy?: boolean } = {}) =>
  yup.object().shape({
    ...(isCopy
      ? { projectId: yup.string().required('ra.validation.required') }
      : {}),
    translations: yup.object().shape({
      [Language.Fi]: getEventGroupsTranslatedFieldsSchema(Language.Fi),
      [Language.Sv]: getEventGroupsTranslatedFieldsSchema(Language.Sv),
      [Language.En]: getEventGroupsTranslatedFieldsSchema(Language.En),
    }),
  });

export const eventGroupsSchema = getEventGroupsSchema();
