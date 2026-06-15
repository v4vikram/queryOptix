export interface User {
  id: string;
  email: string;
  name: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Team {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TeamMember {
  id: string;
  teamId: string;
  userId: string;
  role: 'OWNER' | 'ADMIN' | 'MEMBER';
}

export interface Project {
  id: string;
  name: string;
  description: string | null;
  teamId: string | null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DatabaseConnection {
  id: string;
  projectId: string;
  name: string;
  type: 'POSTGRESQL' | 'MYSQL';
  host: string;
  port: number;
  database: string;
  username: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface QueryAnalysis {
  id: string;
  projectId: string;
  queryText: string;
  score: number;
  executionPlan: any; // JSON execution plan
  durationMs: number;
  createdAt: Date;
}

export interface Recommendation {
  id: string;
  analysisId: string;
  type: 'INDEX' | 'QUERY_REWRITE' | 'SCHEMA_CHANGE';
  title: string;
  description: string;
  impactScore: number; // 0 to 100
  suggestedSql: string | null;
  createdAt: Date;
}
