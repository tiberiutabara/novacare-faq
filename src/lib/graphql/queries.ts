import { gql } from "@apollo/client";

// Graphql queries 
export const GET_FAQS = gql`
  query {
    accordionCollection {
      items {
        title
        accordionItemsCollection {
          items {
            name
            text
          }
        }
      }
    }
  }
`;
