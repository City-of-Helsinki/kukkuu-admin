import {
  type Identifier,
  type RaRecord,
  type RowClickFunction,
  TextField,
  DateField,
  Datagrid,
  ReferenceField,
  useLocaleState,
  useTranslate,
  usePermissions,
  SimpleShowLayout,
  ArrayField,
  FunctionField,
  useGetOne,
} from 'react-admin';
import { Link as RouterLink, useParams } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import MuiLink from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import ArrivalMetricsPanel from '../../common/components/arrivalMetricsPanel/ArrivalMetricsPanel';
import MetricLabelWithTooltip from '../../common/components/metricLabelWithTooltip/MetricLabelWithTooltip';
import KukkuuPageLayout from '../application/layout/kukkuuPageLayout/KukkuuPageLayout';
import KukkuuDetailPage from '../application/layout/kukkuuDetailPage/KukkuuDetailPage';
import OccurrenceTimeRangeField from './fields/OccurrenceTimeRangeField';
import OccurrenceAttendedField from './fields/OccurrenceAttendedField';
import OccurrenceLanguagesField from './fields/OccurrenceLanguagesField';
import {
  OccurrenceArrivedChildrenField,
  OccurrenceArrivedGuardiansField,
} from './fields/OccurrenceArrivedCountsFields';
import Occurrence from './Occurrence';
import Guardian from './Guardian';
import type { Permissions } from '../authentication/authProvider';
import { hasInternalTicketSystem } from '../events/utils';
import projectService from '../projects/projectService';
import type {
  EnrolmentNodeEdge,
  GuardianNode,
  OccurrenceNode,
} from '../api/generatedTypes/graphql';

const OccurrenceDataGridTitle = ({ occurrenceId }: any) => {
  const translate = useTranslate();
  const { data: record } = useGetOne('occurrences', { id: occurrenceId });

  return (
    <>
      {translate('occurrences.fields.enrolmentsCount.label')}
      <span
        style={{
          fontSize: 18,
          color: 'rgba(0, 0, 0, 0.87)',
          marginLeft: 16,
        }}
      >
        {record?.enrolments?.edges.length ?? ''}
      </span>
    </>
  );
};

export const withEnrolment =
  (hasRecord: (record: EnrolmentNodeEdge) => any, otherwise: () => any) =>
  (record: EnrolmentNodeEdge | undefined | null) => {
    if (record) {
      return hasRecord(record);
    }

    return otherwise();
  };

export const withGuardian =
  (hasRecord: (guardian: GuardianNode) => string, otherwise: () => any) =>
  (enrollmentRecord: EnrolmentNodeEdge) => {
    const guardian = enrollmentRecord.node?.child?.guardians.edges[0]?.node;

    if (guardian) {
      return hasRecord(guardian);
    }

    return otherwise();
  };

export const getGuardianFullName = (guardian: GuardianNode) =>
  new Guardian(guardian).fullName;

export const getGuardianLanguage = (guardian: GuardianNode) =>
  new Guardian(guardian).language;

export const getGuardianPhoneNumber = (guardian: GuardianNode) =>
  new Guardian(guardian).phoneNumber;

export const getBreadCrumbs = (record?: RaRecord) =>
  new Occurrence(record as OccurrenceNode).breadcrumbs;

export const getTitle = (record?: RaRecord) =>
  new Occurrence(record as OccurrenceNode).title ?? '';

export const getChildFullName = (enrolmentEdge: EnrolmentNodeEdge) =>
  enrolmentEdge.node?.child?.name.trim();

export const getEnrolmentTotalSeats = (enrolmentEdge: EnrolmentNodeEdge) =>
  enrolmentEdge.node?.totalSeats ?? '-';

export const getAccessibilityNames = (occurrence: OccurrenceNode) =>
  occurrence.accessibilities?.map(({ name }) => name).join(', ') ?? '';

const getChildShowPath = (enrolmentEdge?: Partial<EnrolmentNodeEdge>) => {
  const childId = enrolmentEdge?.node?.child?.id;
  return childId ? `/children/${encodeURIComponent(childId)}/show` : null;
};

export const getEnrolmentRowClick = (
  canViewFamilies: boolean
): RowClickFunction | false => {
  if (!canViewFamilies) {
    return false;
  }

  return (_id: Identifier, _resource: string, record: RaRecord<Identifier>) =>
    getChildShowPath(record as Partial<EnrolmentNodeEdge>) ?? false;
};

const OccurrenceShow = () => {
  const [locale] = useLocaleState();
  const translate = useTranslate();
  const { id } = useParams();
  const { permissions } = usePermissions<Permissions>();
  const { data: record } = useGetOne<OccurrenceNode>('occurrences', { id });
  const projectId =
    record?.event?.project?.id || projectService.projectId || '';
  const isInternal = hasInternalTicketSystem(record?.event);
  const hasArrivalOverride =
    record?.attendedCountOverride !== null &&
    record?.attendedCountOverride !== undefined;
  const canViewFamilies = Boolean(
    permissions?.canViewFamiliesWithinProject(projectId)
  );
  const rowClick = getEnrolmentRowClick(canViewFamilies);
  return (
    <KukkuuDetailPage
      layout={KukkuuPageLayout}
      pageTitle={getTitle}
      breadcrumbs={getBreadCrumbs}
    >
      <SimpleShowLayout>
        <ReferenceField
          label="occurrences.fields.event.label"
          source="event.id"
          reference="events"
          link="show"
        >
          <TextField source="translations.FI.name" />
        </ReferenceField>
        <DateField
          label="occurrences.fields.time.fields.date.label"
          source="time"
          locales={locale}
        />
        <OccurrenceTimeRangeField />
        <ReferenceField
          label="occurrences.fields.venue.label"
          source="venue.id"
          reference="venues"
          link="show"
        >
          <TextField source="translations.FI.name" />
        </ReferenceField>
        <OccurrenceLanguagesField
          source="languages"
          label="occurrences.fields.languages.label"
        />
        <FunctionField
          source="accessibilities"
          label="occurrences.fields.accessibilities.label"
          render={(occurrence: OccurrenceNode) =>
            getAccessibilityNames(occurrence) ||
            translate('occurrences.fields.accessibilities.notSet')
          }
        />
        {isInternal && (
          <FunctionField
            render={(occurrence: RaRecord) =>
              occurrence?.freeSpotNotificationSubscriptions?.edges?.length ??
              '?'
            }
            label="occurrences.fields.freeSpotNotificationSubscriptions.label"
          />
        )}
        {isInternal && record && (
          <Box sx={{ mt: 2, mb: 1 }}>
            <Divider sx={{ mb: 2 }} />
            <Typography
              component="h2"
              variant="subtitle2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              {translate('occurrences.fields.arrivalSummary.label')}
            </Typography>
            <ArrivalMetricsPanel
              attendedSeats={record.attendedSeats ?? 0}
              calculatedAttendedSeats={record.calculatedAttendedSeats ?? 0}
              attendedCountOverride={record.attendedCountOverride}
              attendedChildrenCountOverride={
                record.attendedChildrenCountOverride
              }
              attendedAdultsCountOverride={record.attendedAdultsCountOverride}
              reservedSeats={record.seatCount ?? 0}
              capacity={record.capacity}
              pendingArrivalSeats={record.pendingArrivalSeats ?? 0}
              remainingEmptySeats={record.remainingEmptySeats}
              enrolmentCount={record.enrolmentCount ?? 0}
              handledEnrolmentCount={record.handledEnrolmentCount ?? 0}
              attendedEnrolmentCount={record.attendedEnrolmentCount ?? 0}
            />
          </Box>
        )}
        {isInternal && (
          <Box sx={{ my: 1 }}>
            <Alert severity={hasArrivalOverride ? 'warning' : 'info'}>
              {hasArrivalOverride && (
                <Box
                  component="span"
                  sx={{ display: 'block', mb: 0.5, fontWeight: 500 }}
                >
                  {translate(
                    'occurrences.fields.enrolments.overrideActiveWarning',
                    {
                      override: record.attendedCountOverride,
                    }
                  )}
                </Box>
              )}
              {translate('occurrences.fields.enrolments.arrivedCountsInfo')}
            </Alert>
          </Box>
        )}
        {isInternal && (
          <ArrayField
            label={<OccurrenceDataGridTitle occurrenceId={id} />}
            source="enrolments.edges"
          >
            <Datagrid bulkActionButtons={false} rowClick={rowClick}>
              <FunctionField<EnrolmentNodeEdge>
                label="children.fields.name.label"
                render={withEnrolment(
                  (enrolmentEdge) => {
                    const name = getChildFullName(enrolmentEdge);
                    const childPath = canViewFamilies
                      ? getChildShowPath(enrolmentEdge)
                      : null;
                    if (!name || !childPath) {
                      return name ?? null;
                    }
                    return (
                      <MuiLink
                        component={RouterLink}
                        to={childPath}
                        underline="hover"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {name}
                      </MuiLink>
                    );
                  },
                  () => null
                )}
              />
              <FunctionField<EnrolmentNodeEdge>
                label="enrolments.fields.totalSeats.label"
                render={withEnrolment(getEnrolmentTotalSeats, () => '-')}
              />
              <FunctionField<EnrolmentNodeEdge>
                render={withEnrolment(
                  withGuardian(getGuardianFullName, () =>
                    translate('guardian.doesNotExist')
                  ),
                  () => null
                )}
                label="guardian.name"
              />
              <FunctionField<EnrolmentNodeEdge>
                render={withEnrolment(
                  withGuardian(getGuardianLanguage, () =>
                    translate('guardian.doesNotExist')
                  ),
                  () => null
                )}
                label="events.fields.language.label"
              />
              {/* @ts-ignore - label is magically handled by material-ui */}
              <OccurrenceAttendedField label="enrolments.fields.attended.label" />
              <OccurrenceArrivedChildrenField
                label={
                  <MetricLabelWithTooltip
                    label={translate(
                      'enrolments.fields.arrivedChildrenCount.label'
                    )}
                    tooltip={translate(
                      'enrolments.fields.arrivedChildrenCount.tooltip'
                    )}
                  />
                }
              />
              <OccurrenceArrivedGuardiansField
                label={
                  <MetricLabelWithTooltip
                    label={translate(
                      'enrolments.fields.arrivedGuardiansCount.label'
                    )}
                    tooltip={translate(
                      'enrolments.fields.arrivedGuardiansCount.tooltip'
                    )}
                  />
                }
              />
            </Datagrid>
          </ArrayField>
        )}
      </SimpleShowLayout>
    </KukkuuDetailPage>
  );
};

export default OccurrenceShow;
