import { pickCyclic } from '@/lib/delay';
import type { IUser, TTeam } from '@/types/user.types';

const firstNames = [
  'Ana', 'Luis', 'Sofia', 'Diego', 'Valeria', 'Carlos', 'Camila', 'Jorge',
  'Mariana', 'Pablo', 'Lucia', 'Andres', 'Fernanda', 'Ricardo', 'Daniela', 'Miguel',
] as const;
const lastNames = ['Garcia', 'Lopez', 'Martinez', 'Hernandez', 'Ramirez', 'Torres', 'Flores', 'Rivera'] as const;
const roles = ['Frontend Engineer', 'Backend Engineer', 'Product Designer', 'QA Engineer', 'Engineering Manager', 'Data Analyst'] as const;
const teams: readonly TTeam[] = ['Payments', 'Growth', 'Platform', 'Mobile'];
const cities = ['Mexico City', 'Guadalajara', 'Monterrey', 'Bogota', 'Madrid', 'Remote'] as const;
const skillPool = ['React', 'Node.js', 'SCSS', 'Testing', 'Figma', 'SQL', 'GraphQL', 'Accessibility', 'CI/CD', 'TypeScript'] as const;

export const users: IUser[] = Array.from({ length: 48 }, (_, index) => {
  const id = index + 1;
  const firstName = pickCyclic(firstNames, index);
  const lastName = pickCyclic(lastNames, index * 3);
  const team = pickCyclic(teams, index);

  return {
    id,
    name: `${firstName} ${lastName}`,
    email: `${firstName}.${lastName}${id}@acme.dev`.toLowerCase(),
    role: pickCyclic(roles, index * 5),
    team,
    location: pickCyclic(cities, index * 7),
    active: index % 5 !== 0,
    startedAt: `20${18 + (index % 7)}-0${(index % 9) + 1}-15`,
    skills: [0, 3, 7].map((offset) => pickCyclic(skillPool, index + offset)),
    bio: `${firstName} works on the ${team} team and enjoys pairing with new joiners.`,
  };
});
