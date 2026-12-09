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

import EventGroupsCreate from '../EventGroupsCreate';
import { MyAdminProfileDocument } from '../../../api/generatedTypes/graphql';

vi.mock(
  '../../../application/layout/kukkuuCreatePage/KukkuuCreatePage',
  () => ({
    default: ({ children }: any) => (
      <div data-testid="kukkuu-create-page">{children}</div>
    ),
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

describe('EventGroupsCreate', () => {
  beforeEach(() => {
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
      return { data: null } as any;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders ordinary creation form when copyFrom is absent', async () => {
    useLocationMock.mockReturnValue({ search: '' });
    const dataProvider = testDataProvider();

    render(
      <AdminContext dataProvider={dataProvider}>
        <ResourceContextProvider value="event-groups">
          <EventGroupsCreate />
        </ResourceContextProvider>
      </AdminContext>
    );

    await waitFor(() => {
      expect(screen.getByTestId('kukkuu-create-page')).toBeInTheDocument();
    });
  });

  it('shows an error with a retry action when loading the copy source fails', async () => {
    const user = userEvent.setup();
    useLocationMock.mockReturnValue({ search: '?copyFrom=group-1' });
    const getOne = vi
      .fn()
      .mockRejectedValueOnce(new Error('Load failed'))
      .mockResolvedValueOnce({ data: { id: 'group-1' } });
    const dataProvider = {
      ...testDataProvider(),
      getOne,
    } as any;
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <AdminContext dataProvider={dataProvider} queryClient={queryClient}>
        <ResourceContextProvider value="event-groups">
          <EventGroupsCreate />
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
    useLocationMock.mockReturnValue({ search: '?copyFrom=refetch-group' });
    const getOne = vi
      .fn()
      .mockResolvedValueOnce({ data: { id: 'refetch-group' } })
      .mockRejectedValueOnce(new Error('Background refresh failed'));
    const dataProvider = {
      ...testDataProvider(),
      getOne,
    } as any;
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <AdminContext dataProvider={dataProvider} queryClient={queryClient}>
        <ResourceContextProvider value="event-groups">
          <EventGroupsCreate />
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
