import { gql } from '@apollo/client';

const EventGroupEventFragment = gql`
  fragment EventGroupEventFragment on EventNode {
    id
    name
    image
    participantsPerInvite
    duration
    capacityPerOccurrence
    publishedAt
    readyForEventGroupPublishing
    organisation {
      id
      name
    }
    occurrences {
      edges {
        node {
          id
          enrolmentCount
          capacityOverride
        }
      }
    }
  }
`;

export const eventGroupQuery = gql`
  query EventGroup($id: ID!) {
    eventGroup(id: $id) {
      id
      name
      publishedAt
      translations {
        languageCode
        name
        shortDescription
        description
      }
      events(adminOnly: true) {
        edges {
          node {
            ...EventGroupEventFragment
          }
        }
      }
      project {
        id
      }
    }
  }

  ${EventGroupEventFragment}
`;

export const eventGroupsQuery = gql`
  query EventGroups($projectId: ID) {
    eventGroups(projectId: $projectId) {
      edges {
        node {
          id
          name
        }
      }
    }
  }
`;
