import React from 'react';
import { QueryClient } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  AdminContext,
  testDataProvider,
  ResourceContextProvider,
} from 'react-admin';
import { vi } from 'vitest';
import * as apolloClient from '@apollo/client';

import EventCreate from '../EventCreate';
import projectService from '../../../projects/projectService';
import {
  EventGroupsDocument,
  MyAdminProfileDocument,
} from '../../../api/generatedTypes/graphql';

// Mock KukkuuCreatePage to intercept reactAdminProps.transform
vi.mock(
  '../../../application/layout/kukkuuCreatePage/KukkuuCreatePage',
  () => ({
    default: ({ reactAdminProps, children }: any) => {
      // We render a button that calls transform to verify its logic
      document.body.dataset.defaultRecord = JSON.stringify(
        reactAdminProps.record ?? null
      );
      return (
        <div data-testid="kukkuu-create-page">
          <button
            data-testid="transform-button"
            onClick={() => {
              const result = reactAdminProps.transform({
                name: 'Test Event',
                projectId: 'project-1',
                eventGroupId: 'group-1',
              });
              // Expose result on a DOM element for assertion
              document.body.dataset.transformResult = JSON.stringify(result);
            }}
          >
            Transform
          </button>
          {children}
        </div>
      );
    },
  })
);

const useLocationMock = vi.fn();
vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal<any>();
  return {
    ...actual,
    useLocation: () => useLocationMock(),
  };
});

describe('EventCreate', () => {
  beforeEach(() => {
    document.body.dataset.transformResult = '';
    document.body.dataset.defaultRecord = '';
    vi.spyOn(projectService, 'projectId', 'get').mockReturnValue('project-1');
    vi.spyOn(apolloClient, 'useQuery').mockImplementation((query) => {
      if (query === MyAdminProfileDocument) {
        return {
          data: {
            myAdminProfile: {
              projects: {
                edges: [
                  { node: { id: 'project-1', year: 2023, name: 'Project 1' } },
                ],
              },
            },
          },
        } as any;
      }
      if (query === EventGroupsDocument) {
        return {
          data: {
            eventGroups: {
              edges: [{ node: { id: 'group-1', name: 'Group 1' } }],
            },
          },
        } as any;
      }
      return { data: null } as any;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  const dataProvider = {
    ...testDataProvider(),
    getOne: vi.fn(() => Promise.resolve({ data: { id: 'event-id' } })),
    getList: vi.fn(() => Promise.resolve({ data: [], total: 0 })),
    getMany: vi.fn(() => Promise.resolve({ data: [] })),
  } as any;

  it('uses data.eventGroupId from the form when copying an event', async () => {
    // SCENARIO 1: Copying an event.
    // The user clicks "Copy" on an event, which navigates to `/events/create?copyFrom=event-id`.
    // In this mode, the EventForm renders `<CopyTargetFields>`, allowing the user to select
    // a target Project and Event Group. The selected Event Group is submitted as `data.eventGroupId`.
    useLocationMock.mockReturnValue({ search: '?copyFrom=event-id' });

    render(
      <AdminContext dataProvider={dataProvider}>
        <ResourceContextProvider value="events">
          <EventCreate />
        </ResourceContextProvider>
      </AdminContext>
    );

    await waitFor(() => {
      expect(screen.getByTestId('transform-button')).toBeInTheDocument();
    });

    const button = screen.getByTestId('transform-button');
    button.click();

    const result = JSON.parse(document.body.dataset.transformResult || '{}');
    expect(result.projectId).toBe('project-1');
    expect(result.eventGroupId).toBe('group-1'); // Comes from form data (mocked as 'group-1')
  });

  it('uses url eventGroupId when not copying (e.g. adding directly to an event group)', async () => {
    // SCENARIO 2: Creating a completely new event inside a specific event group.
    // The user goes to an Event Group's page and clicks "Add Event".
    // This navigates to `/events/create?eventGroupId=group-from-url`.
    // In this mode, the `<CopyTargetFields>` are NOT rendered, so the form has no event group input.
    // Instead, the `eventGroupId` is extracted directly from the URL query params.
    useLocationMock.mockReturnValue({ search: '?eventGroupId=group-from-url' });

    render(
      <AdminContext dataProvider={dataProvider}>
        <ResourceContextProvider value="events">
          <EventCreate />
        </ResourceContextProvider>
      </AdminContext>
    );

    await waitFor(() => {
      expect(screen.getByTestId('transform-button')).toBeInTheDocument();
    });

    const button = screen.getByTestId('transform-button');
    button.click();

    const result = JSON.parse(document.body.dataset.transformResult || '{}');
    expect(result.eventGroupId).toBe('group-from-url'); // Comes from the URL parameter
  });

  it('retains initial eventGroupId only when source event project matches active target project', async () => {
    useLocationMock.mockReturnValue({ search: '?copyFrom=event-same-project' });
    const sameProjectDataProvider = {
      ...dataProvider,
      getOne: vi.fn(() =>
        Promise.resolve({
          data: {
            id: 'event-same-project',
            project: { id: 'project-1' },
            eventGroup: { id: 'group-1' },
          },
        })
      ),
    } as any;

    render(
      <AdminContext dataProvider={sameProjectDataProvider}>
        <ResourceContextProvider value="events">
          <EventCreate />
        </ResourceContextProvider>
      </AdminContext>
    );

    await waitFor(() => {
      expect(screen.getByTestId('transform-button')).toBeInTheDocument();
    });

    const defaultRecord = JSON.parse(
      document.body.dataset.defaultRecord || 'null'
    );
    expect(defaultRecord.eventGroupId).toBe('group-1');
  });

  it('clears initial eventGroupId when source event project differs from active target project', async () => {
    useLocationMock.mockReturnValue({
      search: '?copyFrom=event-other-project',
    });
    const crossProjectDataProvider = {
      ...dataProvider,
      getOne: vi.fn(() =>
        Promise.resolve({
          data: {
            id: 'event-other-project',
            project: { id: 'project-other' },
            eventGroup: { id: 'group-other' },
          },
        })
      ),
    } as any;

    render(
      <AdminContext dataProvider={crossProjectDataProvider}>
        <ResourceContextProvider value="events">
          <EventCreate />
        </ResourceContextProvider>
      </AdminContext>
    );

    await waitFor(() => {
      expect(screen.getByTestId('transform-button')).toBeInTheDocument();
    });

    const defaultRecord = JSON.parse(
      document.body.dataset.defaultRecord || 'null'
    );
    expect(defaultRecord.eventGroupId).toBeNull();
  });

  it('shows an error with a retry action when loading the copy source fails', async () => {
    const user = userEvent.setup();
    useLocationMock.mockReturnValue({ search: '?copyFrom=failing-event' });
    const getOne = vi
      .fn()
      .mockRejectedValueOnce(new Error('Load failed'))
      .mockResolvedValueOnce({
        data: { id: 'failing-event', project: { id: 'project-1' } },
      });
    const failingDataProvider = {
      ...dataProvider,
      getOne,
    } as any;
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <AdminContext
        dataProvider={failingDataProvider}
        queryClient={queryClient}
      >
        <ResourceContextProvider value="events">
          <EventCreate />
        </ResourceContextProvider>
      </AdminContext>
    );

    const retryButton = await screen.findByRole('button', {
      name: 'events.copy.retry',
    });
    expect(screen.getByText('events.copy.loadError')).toBeInTheDocument();
    expect(screen.queryByTestId('kukkuu-create-page')).not.toBeInTheDocument();

    await user.click(retryButton);

    await waitFor(() => {
      expect(screen.getByTestId('kukkuu-create-page')).toBeInTheDocument();
    });
    expect(getOne).toHaveBeenCalledTimes(2);
  });

  it('keeps the form mounted when a background refetch of the copy source fails', async () => {
    useLocationMock.mockReturnValue({ search: '?copyFrom=refetch-event' });
    const getOne = vi
      .fn()
      .mockResolvedValueOnce({
        data: { id: 'refetch-event', project: { id: 'project-1' } },
      })
      .mockRejectedValueOnce(new Error('Background refresh failed'));
    const refetchDataProvider = {
      ...dataProvider,
      getOne,
    } as any;
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <AdminContext
        dataProvider={refetchDataProvider}
        queryClient={queryClient}
      >
        <ResourceContextProvider value="events">
          <EventCreate />
        </ResourceContextProvider>
      </AdminContext>
    );

    await waitFor(() => {
      expect(screen.getByTestId('kukkuu-create-page')).toBeInTheDocument();
    });

    await queryClient.refetchQueries();

    expect(getOne).toHaveBeenCalledTimes(2);
    expect(screen.getByTestId('kukkuu-create-page')).toBeInTheDocument();
    expect(screen.queryByText('events.copy.loadError')).not.toBeInTheDocument();
  });
});
