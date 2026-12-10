import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  AdminContext,
  type RaRecord,
  RecordContextProvider,
  ResourceContextProvider,
  SaveContextProvider,
  testDataProvider,
} from 'react-admin';
import * as apolloClient from '@apollo/client';
import { describe, it, expect, vi } from 'vitest';

import EventGroupForm from '../EventGroupForm';
import i18nProvider from '../../../../common/translation/i18nProvider';
import {
  EventGroupsDocument,
  MyAdminProfileDocument,
} from '../../../api/generatedTypes/graphql';

const renderEventGroupForm = ({
  record,
  isCopy = false,
}: {
  record?: RaRecord;
  isCopy?: boolean;
} = {}) => {
  const save = vi.fn();
  render(
    <AdminContext dataProvider={testDataProvider()} i18nProvider={i18nProvider}>
      <ResourceContextProvider value="event-groups">
        <SaveContextProvider value={{ save }}>
          <RecordContextProvider value={record}>
            <EventGroupForm isCopy={isCopy} />
          </RecordContextProvider>
        </SaveContextProvider>
      </ResourceContextProvider>
    </AdminContext>
  );
  return { save };
};

describe('EventGroupForm validation', () => {
  const validRecord = {
    id: 'group-1',
    translations: {
      FI: { name: 'Test group', shortDescription: '', description: '' },
      SV: { name: '', shortDescription: '', description: '' },
      EN: { name: '', shortDescription: '', description: '' },
    },
  };

  it('does not save when shortDescription exceeds 140 characters', async () => {
    const user = userEvent.setup();
    const { save } = renderEventGroupForm({ record: validRecord });

    const shortDescInput = screen.getByLabelText(/^Lyhyt kuvaus/);
    await user.click(shortDescInput);
    await user.paste('a'.repeat(141));
    await user.click(screen.getByRole('button', { name: 'Tallenna' }));

    await waitFor(() => expect(shortDescInput).toBeInvalid());
    expect(screen.getByText(/140/)).toBeInTheDocument();
    expect(save).not.toHaveBeenCalled();
  });

  it('allows saving when shortDescription is within 140 characters', async () => {
    const user = userEvent.setup();
    const { save } = renderEventGroupForm({ record: validRecord });

    const shortDescInput = screen.getByLabelText(/^Lyhyt kuvaus/);
    await user.click(shortDescInput);
    await user.paste('a'.repeat(140));
    await user.click(screen.getByRole('button', { name: 'Tallenna' }));

    await waitFor(() => expect(save).toHaveBeenCalled());
  });

  it('does not save a copied event group when projectId is missing', async () => {
    const useQuerySpy = vi
      .spyOn(apolloClient, 'useQuery')
      .mockImplementation((query) => {
        if (query === MyAdminProfileDocument) {
          return {
            data: {
              myAdminProfile: {
                projects: {
                  edges: [
                    {
                      node: { id: 'project-1', year: 2026, name: 'Project 1' },
                    },
                  ],
                },
              },
            },
          } as ReturnType<typeof apolloClient.useQuery>;
        }
        if (query === EventGroupsDocument) {
          return {
            data: { eventGroups: { edges: [] } },
          } as ReturnType<typeof apolloClient.useQuery>;
        }
        return { data: undefined } as ReturnType<typeof apolloClient.useQuery>;
      });

    try {
      const { save } = renderEventGroupForm({
        isCopy: true,
        record: { ...validRecord, projectId: '' },
      });

      await userEvent.type(screen.getByLabelText(/^Nimi/), ' copy');
      await userEvent.click(screen.getByRole('button', { name: 'Tallenna' }));

      await waitFor(() =>
        expect(
          screen.getByRole('combobox', { name: /^Projekti/i })
        ).toBeInvalid()
      );
      expect(save).not.toHaveBeenCalled();
    } finally {
      useQuerySpy.mockRestore();
    }
  });
});
