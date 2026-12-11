import type { ApolloQueryResult } from '@apollo/client';

import type {
  MethodHandlerParams,
  MethodHandlerResponse,
} from '../../../api/types';
import { queryHandler, handleApiConnection } from '../../../api/utils/apiUtils';
import {
  EventsAndEventGroupsDocument,
  type EventsAndEventGroupsQuery,
  type EventsAndEventGroupsQueryVariables,
} from '../../api/generatedTypes/graphql';
import projectService from '../../projects/projectService';
import { DEFAULT_PER_PAGE } from '../constants';

// NOTE: Relay cursor pagination (first/after, last/before) is not optimal for
// admin UI list views: it lacks a total item count, prevents jumping to
// arbitrary pages or deep-linking/reloading a specific page URL, requires
// stateful in-memory cursor tracking in this module, and cannot express
// explicit sort orders. Once the kukkuu backend adds `limit`, `offset`,
// `count`, and `orderBy` to `eventsAndEventGroups` (matching `messages` and
// `children`), this should be simplified to standard offset pagination.
type CursorState = {
  projectId: string | null;
  perPage: number;
  page: number;
  startCursor: string | null;
  endCursor: string | null;
  lastVariables: Partial<EventsAndEventGroupsQueryVariables>;
};

let cursorState: CursorState | null = null;

export function resetEventsAndEventGroupsCursorState() {
  cursorState = null;
}

/**
 * Translates React-Admin's page-number pagination (`page`, `perPage`) into
 * Relay cursor variables (`first`/`after` and `last`/`before`) using the
 * cursors cached from the previous response.
 *
 * Relay cursor pagination is not ideal for an admin UI list: because cursors
 * are opaque and sequential, we can only step one page forward (`after`) or
 * backward (`before`) from the last fetched page, cannot jump to arbitrary
 * page numbers, and must fall back to page 1 whenever the project/page size
 * changes or a non-adjacent page is requested (e.g., after a reload).
 *
 * Replace this helper with direct `limit`/`offset` variables once the backend
 * supports offset pagination and `count` on `eventsAndEventGroups`.
 */
function buildPaginationVariables(
  projectId: string | null,
  page: number,
  perPage: number
): Partial<EventsAndEventGroupsQueryVariables> {
  if (
    page <= 1 ||
    cursorState?.projectId !== projectId ||
    cursorState?.perPage !== perPage
  ) {
    return { projectId, first: perPage };
  }

  if (page === cursorState.page) {
    return cursorState.lastVariables;
  }

  if (page === cursorState.page + 1 && cursorState.endCursor) {
    return { projectId, first: perPage, after: cursorState.endCursor };
  }

  if (page === cursorState.page - 1 && cursorState.startCursor) {
    return { projectId, last: perPage, before: cursorState.startCursor };
  }

  return { projectId, first: perPage };
}

async function getEventsAndEventGroups(
  params: MethodHandlerParams
): Promise<MethodHandlerResponse> {
  const page = params.pagination?.page ?? 1;
  const perPage = params.pagination?.perPage ?? DEFAULT_PER_PAGE;
  const projectId = projectService.projectId;
  const variables = buildPaginationVariables(projectId, page, perPage);

  const response: ApolloQueryResult<EventsAndEventGroupsQuery> =
    await queryHandler({
      query: EventsAndEventGroupsDocument,
      variables,
    });

  const connection = response.data.eventsAndEventGroups;
  const pageInfo = connection?.pageInfo;
  const { data } = handleApiConnection(connection);

  cursorState = {
    projectId,
    perPage,
    page,
    startCursor: pageInfo?.startCursor ?? null,
    endCursor: pageInfo?.endCursor ?? null,
    lastVariables: variables,
  };

  // Per the Relay Cursor Connections spec, hasNextPage is only guaranteed on
  // forward queries (first/after) and hasPreviousPage on backward queries
  // (last/before), so preserve the known adjacent page when navigating back
  // or forward.
  const hasNextPage = Boolean(
    pageInfo?.hasNextPage || (variables.before && data.length > 0)
  );
  const hasPreviousPage =
    page > 1 &&
    Boolean(pageInfo?.hasPreviousPage || (variables.after && data.length > 0));

  return {
    data,
    pageInfo: {
      hasNextPage,
      hasPreviousPage,
    },
  };
}

const eventsAsEventGroupsApi = {
  getEventsAndEventGroups,
};

export default eventsAsEventGroupsApi;
