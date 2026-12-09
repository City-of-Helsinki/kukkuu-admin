import type { ApolloQueryResult } from '@apollo/client';

import { organisationsQuery } from '../query/OrganisationQueries';
import type { MethodHandler, MethodHandlerParams } from '../../../api/types';
import { queryHandler, handleApiConnection } from '../../../api/utils/apiUtils';
import type { Query } from '../../api/generatedTypes/graphql';

/**
 * Get list of organisations
 */
const getOrganisations: MethodHandler = async (params: MethodHandlerParams) => {
  const response: ApolloQueryResult<Pick<Query, 'organisations'>> =
    await queryHandler({
      query: organisationsQuery,
    });
  const result = handleApiConnection(response.data.organisations);
  const searchQuery =
    typeof params?.filter?.q === 'string'
      ? params.filter.q.trim().toLowerCase()
      : '';

  if (!searchQuery) {
    return result;
  }

  const filteredData = result.data.filter(
    (organisation) =>
      'name' in organisation &&
      typeof organisation.name === 'string' &&
      organisation.name.toLowerCase().includes(searchQuery)
  );

  return {
    data: filteredData,
    total: filteredData.length,
  };
};

export { getOrganisations };
