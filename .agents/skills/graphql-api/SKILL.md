---
name: graphql-api
description: Apollo Server/Client, schema tasarımı, resolver'lar ve subscription'lar için kapsamlı skill seti
---

# GraphQL API Skill

Apollo Server/Client ile GraphQL API tasarımı, resolver pattern'leri ve real-time subscription'lar.

## Apollo Server Setup

```typescript
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post!]!
    createdAt: String!
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
    comments: [Comment!]!
    published: Boolean!
    createdAt: String!
  }

  type Comment {
    id: ID!
    content: String!
    author: User!
    post: Post!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
    posts(published: Boolean, limit: Int, offset: Int): [Post!]!
    post(id: ID!): Post
  }

  type Mutation {
    createUser(input: CreateUserInput!): User!
    createPost(input: CreatePostInput!): Post!
    updatePost(id: ID!, input: UpdatePostInput!): Post!
    deletePost(id: ID!): Boolean!
  }

  input CreateUserInput {
    name: String!
    email: String!
  }

  input CreatePostInput {
    title: String!
    content: String!
    published: Boolean
  }

  input UpdatePostInput {
    title: String
    content: String
    published: Boolean
  }

  type Subscription {
    postCreated: Post!
    commentAdded(postId: ID!): Comment!
  }
`;

const resolvers = {
  Query: {
    users: (_, __, { prisma }) => prisma.user.findMany(),
    user: (_, { id }, { prisma }) => prisma.user.findUnique({ where: { id } }),
    posts: (_, { published, limit = 10, offset = 0 }, { prisma }) =>
      prisma.post.findMany({
        where: published !== undefined ? { published } : {},
        take: limit,
        skip: offset,
        orderBy: { createdAt: 'desc' },
      }),
  },
  Mutation: {
    createPost: async (_, { input }, { prisma, user, pubsub }) => {
      if (!user) throw new Error('Authentication required');
      const post = await prisma.post.create({
        data: { ...input, authorId: user.id },
        include: { author: true },
      });
      pubsub.publish('POST_CREATED', { postCreated: post });
      return post;
    },
  },
  Subscription: {
    postCreated: { subscribe: (_, __, { pubsub }) => pubsub.asyncIterator('POST_CREATED') },
  },
  User: {
    posts: (parent, _, { prisma }) => prisma.post.findMany({ where: { authorId: parent.id } }),
  },
  Post: {
    author: (parent, _, { prisma }) => prisma.user.findUnique({ where: { id: parent.authorId } }),
  },
};
```

## Apollo Client (React)

```typescript
import { ApolloClient, InMemoryCache, ApolloProvider, gql, useQuery, useMutation } from '@apollo/client';

const client = new ApolloClient({
  uri: '/api/graphql',
  cache: new InMemoryCache(),
});

// Query hook
const GET_POSTS = gql`
  query GetPosts($limit: Int, $offset: Int) {
    posts(published: true, limit: $limit, offset: $offset) {
      id title content createdAt
      author { name avatar }
    }
  }
`;

function PostList() {
  const { data, loading, error, fetchMore } = useQuery(GET_POSTS, {
    variables: { limit: 10, offset: 0 },
  });

  if (loading) return <Skeleton />;
  if (error) return <Error message={error.message} />;

  return (
    <>
      {data.posts.map(post => <PostCard key={post.id} post={post} />)}
      <button onClick={() => fetchMore({ variables: { offset: data.posts.length } })}>
        Daha Fazla
      </button>
    </>
  );
}

// Mutation hook
const CREATE_POST = gql`
  mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input) { id title }
  }
`;

function CreatePostForm() {
  const [createPost, { loading }] = useMutation(CREATE_POST, {
    refetchQueries: ['GetPosts'],
    onCompleted: () => toast.success('Post oluşturuldu!'),
  });

  const handleSubmit = (data) => {
    createPost({ variables: { input: data } });
  };
}
```

## DataLoader (N+1 Çözümü)

```typescript
import DataLoader from 'dataloader';

function createLoaders(prisma) {
  return {
    userLoader: new DataLoader(async (ids: string[]) => {
      const users = await prisma.user.findMany({ where: { id: { in: ids } } });
      return ids.map(id => users.find(u => u.id === id));
    }),
  };
}
```

## Referanslar
- [Apollo Documentation](https://www.apollographql.com/docs/)
- [GraphQL Spec](https://spec.graphql.org/)
