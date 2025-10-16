import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

// Contentful setup 
const link = new HttpLink({
  uri: `https://graphql.contentful.com/content/v1/spaces/${import.meta.env.VITE_CONTENTFUL_SPACE}/environments/${import.meta.env.VITE_CONTENTFUL_ENV}`,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_CONTENTFUL_TOKEN}`,
  },
});

// Apollo setup 
export const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: link, 
});
