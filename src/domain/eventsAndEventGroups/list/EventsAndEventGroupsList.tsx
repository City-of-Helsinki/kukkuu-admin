import {
  type RaRecord,
  type Identifier,
  TextField,
  useTranslate,
  NumberField,
  FunctionField,
  TopToolbar,
  Labeled,
  Pagination,
} from 'react-admin';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { toDateTimeString } from '../../../common/utils';
import PublishedField from '../../../common/components/publishedField/PublishedField';
import KukkuuListPage from '../../application/layout/kukkuuListPage/KukkuuListPage';
import { EventList, countCapacity, countOccurrences } from '../../events/utils';
import type {
  EventGroupNode,
  EventNode,
  EventOrEventGroupUnion,
} from '../../api/generatedTypes/graphql';
import { EventsAndEventGroupsListManagementButtonGroup } from './ManagementButtonGroup';
import Empty from './Empty';
import { DEFAULT_PER_PAGE, ROWS_PER_PAGE_OPTIONS } from '../constants';

const EventsAndEventGroupsListToolbar = () => {
  return (
    <TopToolbar
      sx={(theme) => ({
        margin: `0 -${theme.spacing(1)}`,
        '& > *': { margin: `0 ${theme.spacing(1)}` },
      })}
    >
      <EventsAndEventGroupsListManagementButtonGroup />
    </TopToolbar>
  );
};

export function when(
  record: Partial<EventOrEventGroupUnion>,
  whenEvent: (record: EventNode) => any,
  whenEventGroup: (record: EventGroupNode) => any
): any {
  const isEventGroup = record.hasOwnProperty('events');

  if (isEventGroup) {
    const eventGroup = record as EventGroupNode;

    return whenEventGroup(eventGroup);
  } else {
    const event = record as EventNode;

    return whenEvent(event);
  }
}

export const handleRowClick = (
  id: Identifier,
  resource: string,
  record: RaRecord
) => {
  const isEvent = !record.hasOwnProperty('events');
  const isEventGroup = record.hasOwnProperty('events');

  if (isEvent) {
    return `/events/${id}/show`;
  }

  if (isEventGroup) {
    return `/event-groups/${id}/show`;
  }

  return '';
};

const EventsAndEventGroupsList = () => {
  const translate = useTranslate();

  return (
    <KukkuuListPage
      pageTitle={translate('events.list.title')}
      pageDescription={
        <Typography variant="body1" sx={{ mb: 2 }}>
          {translate('events.list.description')}
        </Typography>
      }
      reactAdminProps={{
        actions: <EventsAndEventGroupsListToolbar />,
        empty: <Empty />,
        pagination: <Pagination rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS} />,
        perPage: DEFAULT_PER_PAGE,
        storeKey: false,
        disableSyncWithLocation: true,
      }}
      datagridProps={{
        rowClick: handleRowClick,
      }}
    >
      <TextField
        source="name"
        sortable={false}
        label={translate('events.fields.name.label')}
        sx={(theme) => ({ fontWeight: theme.typography.fontWeightBold })}
      />
      <FunctionField
        label="events.fields.organisation.label"
        render={(record: Partial<EventOrEventGroupUnion>) => {
          if (!record) return null;
          return when(
            record,
            (event: EventNode) => event.organisation?.name || '',
            () => ''
          );
        }}
      />
      <FunctionField
        label="eventsAndEventGroups.list.type.label"
        render={(record: Partial<EventOrEventGroupUnion>) => {
          if (!record) {
            return null;
          }
          return when(
            record,
            () => translate('eventsAndEventGroups.list.type.event.label'),
            () => translate('eventsAndEventGroups.list.type.eventGroup.label')
          );
        }}
        sx={(theme) => ({
          textTransform: 'uppercase',
          fontWeight: theme.typography.fontWeightBold,
        })}
      />
      <NumberField
        label="eventsAndEventGroups.list.eventCount.label"
        source="events.edges.length"
        sortable={false}
        emptyText="1"
        sx={(theme) => ({ fontWeight: theme.typography.fontWeightBold })}
      />
      <FunctionField
        label="events.fields.totalCapacity.label"
        textAlign="right"
        render={(record?: Partial<EventOrEventGroupUnion>) => {
          if (!record) {
            return null;
          }
          return when(
            record,
            (event: EventNode) => {
              return (
                countCapacity(event) ??
                translate('events.fields.totalCapacity.unknown')
              );
            },
            (eventGroup: EventGroupNode) => {
              return (
                countCapacity(...EventList(eventGroup.events).items) ??
                translate('events.fields.totalCapacity.unknown')
              );
            }
          );
        }}
      />
      <FunctionField
        label="events.fields.numOfOccurrences.label"
        textAlign="right"
        render={(record?: Partial<EventOrEventGroupUnion>) => {
          if (!record) {
            return null;
          }

          return when(
            record,
            (event: EventNode) => {
              return countOccurrences(event);
            },
            (eventGroup: EventGroupNode) => {
              return countOccurrences(...EventList(eventGroup.events).items);
            }
          );
        }}
      />
      <Labeled label={translate('events.fields.publishedAt.label')}>
        <Box
          sx={(theme) => ({
            '& .MuiTypography-root': {
              fontWeight: theme.typography.fontWeightBold,
            },
          })}
        >
          <PublishedField
            source="publishedAt"
            render={(date: Date) =>
              `${translate(
                'events.fields.publishedAt.published.label'
              )} ${toDateTimeString(date)}`
            }
            emptyText={translate(
              'events.fields.publishedAt.values.NOT_PUBLISHED'
            )}
          />
        </Box>
      </Labeled>
    </KukkuuListPage>
  );
};

export default EventsAndEventGroupsList;
