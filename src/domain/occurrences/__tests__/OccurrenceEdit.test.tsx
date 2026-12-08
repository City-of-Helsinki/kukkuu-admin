import { render, screen } from '@testing-library/react';
import {
  AdminContext,
  RecordContextProvider,
  ResourceContextProvider,
  testDataProvider,
} from 'react-admin';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, it, expect, vi, afterEach } from 'vitest';

import OccurrenceEdit, { OccurrenceEditForm } from '../OccurrenceEdit';
import { TicketSystem } from '../../api/generatedTypes/graphql';
import i18nProvider from '../../../common/translation/i18nProvider';
import projectService from '../../projects/projectService';
import authService from '../../authentication/authService';

const venue = { id: 'venue-1', translations: { FI: { name: 'Paikka' } } };

const getVenuesOnly = (resource: string) =>
  resource === 'venues' ? [venue] : [];

const dataProvider = testDataProvider({
  getList: vi.fn().mockImplementation((resource: string) => {
    const data = getVenuesOnly(resource);
    return Promise.resolve({ data, total: data.length });
  }),
  getMany: vi
    .fn()
    .mockImplementation((resource: string) =>
      Promise.resolve({ data: getVenuesOnly(resource) })
    ),
});

const renderOccurrenceEditForm = (ticketSystemType: TicketSystem) =>
  render(
    <AdminContext dataProvider={dataProvider} i18nProvider={i18nProvider}>
      <ResourceContextProvider value="occurrences">
        <RecordContextProvider
          value={{
            id: 'occurrence-1',
            time: '2027-02-01T10:00:00Z',
            event: {
              id: 'event-1',
              publishedAt: null,
              ticketSystem: { type: ticketSystemType },
            },
            venue: { id: venue.id },
            languages: [{ id: 'lang-1', alpha3Code: 'fin', name: 'suomi' }],
            accessibilities: [],
          }}
        >
          <OccurrenceEditForm />
        </RecordContextProvider>
      </ResourceContextProvider>
    </AdminContext>
  );

const venueHelperText = /^Mikäli valikosta ei löydy/;
const capacityOverrideLabel = /^Esiintymäkohtainen kapasiteetti/;

describe('OccurrenceEditForm', () => {
  it('has the venue, the capacity override and the delete button for an internal event', async () => {
    renderOccurrenceEditForm(TicketSystem.Internal);

    expect(await screen.findByText(venueHelperText)).toBeInTheDocument();
    expect(screen.getByLabelText(capacityOverrideLabel)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Poista' })).toBeInTheDocument();
  });

  it('only allows editing the time, languages and accessibilities for an external event', async () => {
    renderOccurrenceEditForm(TicketSystem.Ticketmaster);

    expect(
      await screen.findByRole('combobox', { name: /^Kielet/ })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('combobox', { name: /^Saavutettavuus/ })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/^Päivämäärä/)).toBeInTheDocument();
    expect(screen.queryByText(venueHelperText)).not.toBeInTheDocument();
    expect(
      screen.queryByLabelText(capacityOverrideLabel)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Poista' })
    ).not.toBeInTheDocument();
  });
});

describe('OccurrenceEdit', () => {
  afterEach(() => {
    projectService.clear();
    vi.restoreAllMocks();
  });

  it('renders project context mismatch guard when occurrence belongs to another project', async () => {
    projectService.projectId = 'project-1';
    vi.spyOn(authService, 'isAuthenticated').mockReturnValue(true);

    const editDataProvider = {
      ...dataProvider,
      getOne: vi.fn().mockResolvedValue({
        data: {
          id: 'occurrence-1',
          time: '2027-02-01T10:00:00Z',
          event: {
            id: 'event-1',
            project: { id: 'project-2' },
            publishedAt: null,
            ticketSystem: { type: TicketSystem.Internal },
          },
          venue: { id: venue.id },
          languages: [{ id: 'lang-1', alpha3Code: 'fin', name: 'suomi' }],
          accessibilities: [],
        },
      }),
      getMyAdminProfile: vi.fn().mockResolvedValue({
        data: {
          projects: {
            edges: [
              { node: { id: 'project-1', year: 2026, name: 'Project 1' } },
              { node: { id: 'project-2', year: 2027, name: 'Project 2' } },
            ],
          },
        },
      }),
    };

    render(
      <MemoryRouter initialEntries={['/occurrences/occurrence-1']}>
        <AdminContext
          dataProvider={editDataProvider}
          i18nProvider={i18nProvider}
        >
          <ResourceContextProvider value="occurrences">
            <Routes>
              <Route path="/occurrences/:id" element={<OccurrenceEdit />} />
            </Routes>
          </ResourceContextProvider>
        </AdminContext>
      </MemoryRouter>
    );

    expect(await screen.findByText('Vaihda projektia?')).toBeInTheDocument();
    expect(screen.queryByText(venueHelperText)).not.toBeInTheDocument();
  });
});
