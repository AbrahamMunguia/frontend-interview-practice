export type TTeam = 'Payments' | 'Growth' | 'Platform' | 'Mobile';

export interface IUser {
  id: number;
  name: string;
  email: string;
  role: string;
  team: TTeam;
  location: string;
  active: boolean;
  startedAt: string;
  skills: string[];
  bio: string;
}

/** Shape returned by the list endpoint (`GET /api/users`). */
export type TUserSummary = Pick<IUser, 'id' | 'name' | 'role' | 'team' | 'active'>;
