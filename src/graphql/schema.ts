import { gql } from "apollo-server";



export const typeDefs = gql`

  enum Status {
    PENDING
    IN_PROGRESS
    COMPLETED
  }
  
  enum Priority {
    LOW
    MEDIUM
    HIGH
  }
  
  type User {
    _id: ID!
    username: String!
    email: String!
    password: String!
    createdAt: Date
  }

  type Task {
    _id: ID!
    title: String!
    projectId: ID!
    assignedTo: [ID]!
    status: Status!
    priority: Priority!
    dueDate: Date
  }

   type Project {
    _id: ID!
    name: String!
    description: String
    startDate: Date!
    endDate: Date!
    owner: ID!
    members: [ID!]!
  }

  type Query {
    
  }

  type Mutation {
   
  }
`;