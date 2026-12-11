import { gql } from '@apollo/client';

const EventFragment = gql`
  fragment EventFragment on EventNode {
    id
    name
    image
    participantsPerInvite
    duration
    capacityPerOccurrence
    publishedAt
    duration
    occurrences {
      edges {
        node {
          id
          capacityOverride
        }
      }
    }
    organisation {
      id
      name
    }
  }
`;

export const eventsAndEventGroupsQuery = gql`
  query EventsAndEventGroups(
    $projectId: ID
    $first: Int
    $after: String
    $last: Int
    $before: String
  ) {
    eventsAndEventGroups(
      projectId: $projectId
      adminOnly: true
      first: $first
      after: $after
      last: $last
      before: $before
    ) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          ... on EventNode {
            ...EventFragment
          }
          ... on EventGroupNode {
            id
            name
            publishedAt
            events(adminOnly: true) {
              edges {
                node {
                  ...EventFragment
                }
              }
            }
          }
        }
      }
    }
  }

  ${EventFragment}
`;
