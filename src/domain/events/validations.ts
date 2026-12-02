import {
  composeSyncValidators,
  maxLength,
  minValue,
  required,
} from 'react-admin';
import moment from 'moment-timezone';

import { Language, type TicketSystem } from '../api/generatedTypes/graphql';
import { hasInternalTicketSystem } from './utils';

export const validateShortDescription = maxLength(160);

export const validateParticipantsPerInvite = required();

export const validateCapacityPerOccurrence = [minValue(0), required()];

export const validateDuration = minValue(0);

/**
 * Validates that external ticket system end time is not in the past.
 *
 * @param value - The ISO datetime string or Date representing ticket system end time.
 * @returns Translation error key if datetime is in the past, otherwise undefined.
 */
export const validateTicketSystemEndTime = (value?: string | null) => {
  if (!value) return undefined;
  const endMoment = moment(value);
  if (!endMoment.isValid()) return undefined;
  return endMoment.isAfter(moment())
    ? undefined
    : 'events.fields.ticketSystemEndTime.pastErrorMessage';
};

type EventValidationValues = {
  translations?: Partial<
    Record<Language, { name?: string; shortDescription?: string | null }>
  >;
  organisationId?: string;
  themePathIds?: string[];
  participantsPerInvite?: string | null;
  duration?: number | string | null;
  capacityPerOccurrence?: number | string | null;
  projectId?: string | null;
  ticketSystem?: {
    type?: TicketSystem;
    endTime?: string | null;
    url?: string | null;
  };
};

type EventValidationOptions = {
  isThemePathOptional?: boolean;
  isEditing?: boolean;
  isCopy?: boolean;
};

const validateTranslationShortDescriptions = (
  values: EventValidationValues
) => {
  const translationErrors: Partial<
    Record<Language, { shortDescription: unknown }>
  > = {};
  for (const lang of Object.values(Language)) {
    const shortDescError = validateShortDescription(
      values?.translations?.[lang]?.shortDescription,
      values
    );
    if (shortDescError) {
      translationErrors[lang] = { shortDescription: shortDescError };
    }
  }
  return Object.keys(translationErrors).length > 0
    ? translationErrors
    : undefined;
};

const validateInternalTicketSystemFields = (values: EventValidationValues) => {
  const errors: Record<string, unknown> = {};
  const durationError = validateDuration(values?.duration, values);
  if (durationError) {
    errors.duration = durationError;
  }
  const capacityError = composeSyncValidators(validateCapacityPerOccurrence)(
    values?.capacityPerOccurrence,
    values,
    {}
  );
  if (capacityError) {
    errors.capacityPerOccurrence = capacityError;
  }
  return errors;
};

const validateExternalTicketSystemFields = (
  ticketSystem: EventValidationValues['ticketSystem'],
  isEditing: boolean
) => {
  const ticketSystemErrors: Record<string, unknown> = {};
  const endTimeError = isEditing
    ? undefined
    : validateTicketSystemEndTime(ticketSystem?.endTime);
  if (endTimeError) {
    ticketSystemErrors.endTime = endTimeError;
  }
  const urlError = validateUrl(ticketSystem?.url);
  if (urlError) {
    ticketSystemErrors.url = urlError;
  }
  return Object.keys(ticketSystemErrors).length > 0
    ? ticketSystemErrors
    : undefined;
};

const validateTicketSystemFields = (
  values: EventValidationValues,
  isEditing: boolean
): Record<string, unknown> => {
  if (hasInternalTicketSystem(values)) {
    return validateInternalTicketSystemFields(values);
  }
  const ticketSystemErrors = validateExternalTicketSystemFields(
    values?.ticketSystem,
    isEditing
  );
  return ticketSystemErrors ? { ticketSystem: ticketSystemErrors } : {};
};

/**
 * Validates event form values.
 *
 * @param values - Event form field values.
 * @param options.isThemePathOptional - Whether theme path selection is optional.
 * @param options.isEditing - Whether the form is in edit mode. When editing, past-date
 *   validation for ticketSystem.endTime is dismissed.
 * @param options.isCopy - Whether the form is copying an event. When copying,
 *   target projectId is required.
 * @returns An errors object with field-specific validation error keys.
 */
export const validateEvent = (
  values: EventValidationValues,
  {
    isThemePathOptional = false,
    isEditing = false,
    isCopy = false,
  }: EventValidationOptions = {}
) => {
  const errors: Record<string, unknown> = {};
  if (!values?.translations?.FI?.name) {
    errors['it-does-not-matter'] = {
      type: 'required',
      message: 'what-we-have-here',
    };
  }
  const translationErrors = validateTranslationShortDescriptions(values);
  if (translationErrors) {
    errors.translations = translationErrors;
  }
  if (isCopy && !values?.projectId) {
    errors.projectId = 'ra.validation.required';
  }
  if (!values?.organisationId) {
    errors.organisationId = 'ra.validation.required';
  }
  if (!isThemePathOptional && !values?.themePathIds?.length) {
    errors.themePathIds = 'ra.validation.required';
  }
  const participantsError = validateParticipantsPerInvite(
    values?.participantsPerInvite,
    values
  );
  if (participantsError) {
    errors.participantsPerInvite = participantsError;
  }
  Object.assign(errors, validateTicketSystemFields(values, isEditing));
  return errors;
};

export const validateUrl = (input?: string | null) => {
  const trimmed = input?.trim();
  if (!trimmed) return undefined;
  const error = 'events.validationErrors.url';
  let url;
  try {
    url = new URL(trimmed);
  } catch (_) {
    return error;
  }
  return ['http:', 'https:'].includes(url.protocol) ? undefined : error;
};
