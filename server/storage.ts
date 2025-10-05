import { 
  users, 
  teamRecruitments,
  teamApplications,
  type User, 
  type InsertUser,
  type TeamRecruitment,
  type InsertTeamRecruitment,
  type TeamApplication,
  type InsertTeamApplication
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createTeamRecruitment(recruitment: InsertTeamRecruitment): Promise<TeamRecruitment>;
  getAllTeamRecruitments(): Promise<TeamRecruitment[]>;
  
  createTeamApplication(application: InsertTeamApplication): Promise<TeamApplication>;
  getAllTeamApplications(): Promise<TeamApplication[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createTeamRecruitment(recruitment: InsertTeamRecruitment): Promise<TeamRecruitment> {
    const [created] = await db
      .insert(teamRecruitments)
      .values(recruitment)
      .returning();
    return created;
  }

  async getAllTeamRecruitments(): Promise<TeamRecruitment[]> {
    return await db
      .select()
      .from(teamRecruitments)
      .orderBy(desc(teamRecruitments.createdAt));
  }

  async createTeamApplication(application: InsertTeamApplication): Promise<TeamApplication> {
    const [created] = await db
      .insert(teamApplications)
      .values(application)
      .returning();
    return created;
  }

  async getAllTeamApplications(): Promise<TeamApplication[]> {
    return await db
      .select()
      .from(teamApplications)
      .orderBy(desc(teamApplications.createdAt));
  }
}

export const storage = new DatabaseStorage();
