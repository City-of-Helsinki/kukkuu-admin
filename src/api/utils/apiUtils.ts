import type {
  QueryOptions,
  OperationVariables,
  MutationOptions,
} from '@apollo/client';
import { HttpError } from 'react-admin';
import mapValues from 'lodash/mapValues';

import client from '../apolloClient/client';
import { API_ERROR_MESSAGE } from '../constants/ApiConstants';
import type {
  Nullish,
  AdminUITranslation,
  ApiTranslation,
  ApiNode,
  ApiConnection,
} from '../types';

const isPermissionDeniedError = (error: unknown): boolean => {
  const graphQLErrors = (
    error as { graphQLErrors?: { extensions?: { code?: string } }[] }
  )?.graphQLErrors;
  return Boolean(
    graphQLErrors?.some(
      (graphQLError) =>
        graphQLError?.extensions?.code === 'PERMISSION_DENIED_ERROR'
    )
  );
};

const toHttpError = (error: any): HttpError => {
  if (isPermissionDeniedError(error)) {
    return new HttpError('api.error.permissionDenied', 403);
  }
  return new HttpError(error?.message || API_ERROR_MESSAGE, error?.status);
};

/**
 * Add generic error handler for Apollo query
 * with error match with React-admin error handling standard
 * @param queryOptions Apollo query options
 */
export const queryHandler = async (
  queryOptions: QueryOptions<OperationVariables>
) => {
  try {
    const res = await client.query(queryOptions);
    return res;
  } catch (error: any) {
    throw toHttpError(error);
  }
};

export const mutationHandler = async (
  mutationOptions: MutationOptions<OperationVariables>
) => {
  try {
    return await client.mutate(mutationOptions);
  } catch (error: any) {
    throw toHttpError(error);
  }
};

/**
 * Convert translations from the API data form
 *
 * [
 *   {
 *     "languageCode": "FI",
 *     "name": "foo",
 *     "address": "bar",
 *     "__typename": "bazType"
 *   }
 * ]
 *
 * to the form used in this app
 *
 * {
 *   "FI": {
 *     "name": "foo",
 *     "address": "bar"
 *   }
 * }
 */
export const normalizeApiTranslations = <T extends ApiTranslation>(
  apiTranslations: T[]
) => {
  const translations: AdminUITranslation<Omit<T, 'languageCode'>> = {};
  for (const apiTranslation of apiTranslations) {
    const { languageCode, ...fields } = apiTranslation;
    delete (fields as { __typename?: string }).__typename;
    translations[languageCode] = fields;
  }
  return translations;
};

/**
 * Convert local data translations back to API ones.
 */
export const denormalizeLocalTranslations = <T>(
  adminTranslations: AdminUITranslation<T>
) => {
  const apiTranslations: T[] = [];
  for (const [languageCode, translationEntry] of Object.entries(
    adminTranslations
  )) {
    const normalizedData = mapValues(
      translationEntry as unknown as object,
      (v) => v ?? ''
    );
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    apiTranslations.push({ languageCode, ...normalizedData } as T);
  }
  return apiTranslations;
};

/**
 *
 * Convert translations from the API single data entity to a local one.
 * If no translations, return the entity data.
 *
 * {
 *   id: string;
 *   translations: APITranslation[];
 *   __typename: string;
 *   ...rest
 * }
 *
 * to the form used in this app
 *
 * {
 *   id: string;
 *   translations: LocalTranslation[];
 *   ...rest
 * }
 */
export const mapApiDataToLocalData = <T extends ApiNode>(
  apiNode: T | Nullish
) => {
  if (!apiNode) return null;
  const apiData = { ...apiNode };
  delete (apiData as { __typename?: string }).__typename;
  return apiData.translations
    ? {
        ...apiData,
        translations: normalizeApiTranslations(apiData.translations),
      }
    : apiData;
};

// TODO add proper typing
export const mapLocalDataToApiData = (record: any) => {
  return record.translations
    ? {
        ...record,
        translations: denormalizeLocalTranslations(record.translations),
      }
    : record;
};

export const handleApiConnection = (connection: ApiConnection | Nullish) => {
  const data =
    connection?.edges?.flatMap(
      (edge) => mapApiDataToLocalData(edge?.node) ?? []
    ) ?? [];
  const total = connection?.count ?? data.length;
  return { data, total };
};

export const handleApiNode = <T extends ApiNode>(node: T | Nullish) => {
  return { data: mapApiDataToLocalData(node) };
};
