import { NetworkStatus, type ApolloQueryResult } from '@apollo/client';
import { vi } from 'vitest';

import * as apiUtils from '../../../../api/utils/apiUtils';
import {
  EventsAndEventGroupsDocument,
  EventParticipantsPerInvite,
  type EventsAndEventGroupsQuery,
} from '../../../api/generatedTypes/graphql';
import projectService from '../../../projects/projectService';
import eventsAndEventGroupsApi, {
  resetEventsAndEventGroupsCursorState,
} from '../eventsAndEventGroupsApi';

const makeEventNode = (id: string) => ({
  __typename: 'EventNode' as const,
  id,
  name: `Event ${id}`,
  image: '',
  participantsPerInvite: EventParticipantsPerInvite.ChildAndGuardian,
  duration: null,
  capacityPerOccurrence: null,
  publishedAt: null,
  occurrences: null,
  organisation: null,
});

const makeResponse = ({
  ids,
  hasNextPage = false,
  hasPreviousPage = false,
  startCursor = null,
  endCursor = null,
}: {
  ids: string[];
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
  startCursor?: string | null;
  endCursor?: string | null;
}): ApolloQueryResult<EventsAndEventGroupsQuery> => ({
  loading: false,
  networkStatus: NetworkStatus.ready,
  data: {
    eventsAndEventGroups: {
      __typename: 'EventOrEventGroupConnection',
      pageInfo: {
        __typename: 'PageInfo',
        hasNextPage,
        hasPreviousPage,
        startCursor,
        endCursor,
      },
      edges: ids.map((id) => ({
        __typename: 'EventOrEventGroupEdge',
        node: makeEventNode(id),
      })),
    },
  },
});

describe('eventsAndEventGroupsApi.getEventsAndEventGroups', () => {
  beforeEach(() => {
    projectService.projectId = 'project-1';
    resetEventsAndEventGroupsCursorState();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    projectService.clear();
  });

  it('fetches page 1 with first and returns data with pageInfo', async () => {
    const queryHandlerSpy = vi
      .spyOn(apiUtils, 'queryHandler')
      .mockResolvedValueOnce(
        makeResponse({
          ids: ['evt-1', 'evt-2'],
          hasNextPage: true,
          hasPreviousPage: false,
          startCursor: 'start-1',
          endCursor: 'end-1',
        })
      );

    const result = await eventsAndEventGroupsApi.getEventsAndEventGroups({
      pagination: { page: 1, perPage: 25 },
    });

    expect(queryHandlerSpy).toHaveBeenCalledWith({
      query: EventsAndEventGroupsDocument,
      variables: { projectId: 'project-1', first: 25 },
    });
    expect(result).toEqual({
      data: [
        expect.objectContaining({ id: 'evt-1', name: 'Event evt-1' }),
        expect.objectContaining({ id: 'evt-2', name: 'Event evt-2' }),
      ],
      pageInfo: {
        hasNextPage: true,
        hasPreviousPage: false,
      },
    });
  });

  it('uses after when paginating forward and before when paginating backward', async () => {
    const queryHandlerSpy = vi
      .spyOn(apiUtils, 'queryHandler')
      .mockResolvedValueOnce(
        makeResponse({
          ids: ['evt-1'],
          hasNextPage: true,
          hasPreviousPage: false,
          startCursor: 'start-1',
          endCursor: 'end-1',
        })
      )
      .mockResolvedValueOnce(
        makeResponse({
          ids: ['evt-2'],
          hasNextPage: true,
          // Relay forward queries may return hasPreviousPage: false
          hasPreviousPage: false,
          startCursor: 'start-2',
          endCursor: 'end-2',
        })
      )
      .mockResolvedValueOnce(
        makeResponse({
          ids: ['evt-3'],
          hasNextPage: false,
          hasPreviousPage: false,
          startCursor: 'start-3',
          endCursor: 'end-3',
        })
      )
      .mockResolvedValueOnce(
        makeResponse({
          ids: ['evt-2'],
          // Relay backward queries may return hasNextPage: false
          hasNextPage: false,
          hasPreviousPage: true,
          startCursor: 'start-2',
          endCursor: 'end-2',
        })
      );

    await eventsAndEventGroupsApi.getEventsAndEventGroups({
      pagination: { page: 1, perPage: 25 },
    });

    const page2 = await eventsAndEventGroupsApi.getEventsAndEventGroups({
      pagination: { page: 2, perPage: 25 },
    });
    expect(queryHandlerSpy).toHaveBeenNthCalledWith(2, {
      query: EventsAndEventGroupsDocument,
      variables: { projectId: 'project-1', first: 25, after: 'end-1' },
    });
    expect(page2.pageInfo).toEqual({
      hasNextPage: true,
      hasPreviousPage: true,
    });

    await eventsAndEventGroupsApi.getEventsAndEventGroups({
      pagination: { page: 3, perPage: 25 },
    });
    expect(queryHandlerSpy).toHaveBeenNthCalledWith(3, {
      query: EventsAndEventGroupsDocument,
      variables: { projectId: 'project-1', first: 25, after: 'end-2' },
    });

    const backToPage2 = await eventsAndEventGroupsApi.getEventsAndEventGroups({
      pagination: { page: 2, perPage: 25 },
    });
    expect(queryHandlerSpy).toHaveBeenNthCalledWith(4, {
      query: EventsAndEventGroupsDocument,
      variables: { projectId: 'project-1', last: 25, before: 'start-3' },
    });
    expect(backToPage2.pageInfo).toEqual({
      hasNextPage: true,
      hasPreviousPage: true,
    });
  });

  it('reuses the same cursor variables when refreshing the current page', async () => {
    const queryHandlerSpy = vi
      .spyOn(apiUtils, 'queryHandler')
      .mockResolvedValueOnce(
        makeResponse({
          ids: ['evt-1'],
          hasNextPage: true,
          startCursor: 'start-1',
          endCursor: 'end-1',
        })
      )
      .mockResolvedValueOnce(
        makeResponse({
          ids: ['evt-2'],
          hasNextPage: false,
          startCursor: 'start-2',
          endCursor: 'end-2',
        })
      )
      .mockResolvedValueOnce(
        makeResponse({
          ids: ['evt-2'],
          hasNextPage: false,
          startCursor: 'start-2',
          endCursor: 'end-2',
        })
      );

    await eventsAndEventGroupsApi.getEventsAndEventGroups({
      pagination: { page: 1, perPage: 25 },
    });
    await eventsAndEventGroupsApi.getEventsAndEventGroups({
      pagination: { page: 2, perPage: 25 },
    });
    await eventsAndEventGroupsApi.getEventsAndEventGroups({
      pagination: { page: 2, perPage: 25 },
    });

    expect(queryHandlerSpy).toHaveBeenNthCalledWith(3, {
      query: EventsAndEventGroupsDocument,
      variables: { projectId: 'project-1', first: 25, after: 'end-1' },
    });
  });

  it('resets cursors when perPage or projectId changes', async () => {
    const queryHandlerSpy = vi
      .spyOn(apiUtils, 'queryHandler')
      .mockResolvedValueOnce(
        makeResponse({
          ids: ['evt-1'],
          hasNextPage: true,
          startCursor: 'start-1',
          endCursor: 'end-1',
        })
      )
      .mockResolvedValueOnce(
        makeResponse({
          ids: ['evt-1', 'evt-2'],
          hasNextPage: false,
          startCursor: 'start-100',
          endCursor: 'end-100',
        })
      )
      .mockResolvedValueOnce(
        makeResponse({
          ids: ['evt-p2'],
          hasNextPage: false,
          startCursor: 'start-p2',
          endCursor: 'end-p2',
        })
      );

    await eventsAndEventGroupsApi.getEventsAndEventGroups({
      pagination: { page: 1, perPage: 25 },
    });

    await eventsAndEventGroupsApi.getEventsAndEventGroups({
      pagination: { page: 2, perPage: 100 },
    });
    expect(queryHandlerSpy).toHaveBeenNthCalledWith(2, {
      query: EventsAndEventGroupsDocument,
      variables: { projectId: 'project-1', first: 100 },
    });

    projectService.projectId = 'project-2';
    await eventsAndEventGroupsApi.getEventsAndEventGroups({
      pagination: { page: 2, perPage: 100 },
    });
    expect(queryHandlerSpy).toHaveBeenNthCalledWith(3, {
      query: EventsAndEventGroupsDocument,
      variables: { projectId: 'project-2', first: 100 },
    });
  });
});
