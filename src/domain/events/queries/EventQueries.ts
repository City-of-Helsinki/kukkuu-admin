import { gql } from '@apollo/client';

export const eventsQuery = gql`
  query Events($projectId: ID) {
    events(projectId: $projectId, adminOnly: true) {
      edges {
        node {
          id
          name
          image
          participantsPerInvite
          duration
          translations {
            languageCode
            name
            imageAltText
            description
            shortDescription
          }
          capacityPerOccurrence
          publishedAt
          occurrences {
            edges {
              node {
                id
              }
            }
          }
          organisation {
            id
            name
          }
          ticketSystem {
            type
            ... on TicketmasterEventTicketSystem {
              url
              endTime
            }
            ... on LippupisteEventTicketSystem {
              url
              endTime
            }
            ... on TixlyEventTicketSystem {
              url
              endTime
            }
          }
        }
      }
    }
  }
`;

export const eventQuery = gql`
  query Event($id: ID!) {
    event(id: $id) {
      id
      name
      image
      participantsPerInvite
      duration
      translations {
        languageCode
        name
        imageAltText
        description
        shortDescription
      }
      capacityPerOccurrence
      publishedAt
      registrationOpensAt
      readyForEventGroupPublishing
      eventGroup {
        id
        name
      }
      occurrences {
        edges {
          node {
            id
          }
        }
      }
      project {
        id
        myPermissions {
          publish
        }
      }
      organisation {
        id
        name
      }
      themePaths {
        id
        slug
        name
      }
      ticketSystem {
        type
        ... on TicketmasterEventTicketSystem {
          usedPasswordCount
          freePasswordCount
          url
          endTime
        }
        ... on LippupisteEventTicketSystem {
          usedPasswordCount
          freePasswordCount
          url
          endTime
        }
        ... on TixlyEventTicketSystem {
          usedPasswordCount
          freePasswordCount
          url
          endTime
        }
      }
    }
  }
`;
