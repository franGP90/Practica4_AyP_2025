import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo"
import { IResolvers } from "@graphql-tools/utils";
import { createUser, validateUser } from "../collections/users";
import { signToken } from "../auth";

const nameCollection = "VideoGames";
const COLLECTION_USERS = "usersVideoGames";

export const resolvers: IResolvers = {
  Query: {

  },



  Mutation: {
  }
};