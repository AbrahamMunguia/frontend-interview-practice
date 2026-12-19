const firstNames = [
  'Ana', 'Luis', 'Sofia', 'Diego', 'Valeria', 'Carlos', 'Camila', 'Jorge',
  'Mariana', 'Pablo', 'Lucia', 'Andres', 'Fernanda', 'Ricardo', 'Daniela', 'Miguel',
];
const lastNames = ['Garcia', 'Lopez', 'Martinez', 'Hernandez', 'Ramirez', 'Torres', 'Flores', 'Rivera'];
const roles = ['Frontend Engineer', 'Backend Engineer', 'Product Designer', 'QA Engineer', 'Engineering Manager', 'Data Analyst'];
const teams = ['Payments', 'Growth', 'Platform', 'Mobile'];
const cities = ['Mexico City', 'Guadalajara', 'Monterrey', 'Bogota', 'Madrid', 'Remote'];
const skillPool = ['React', 'Node.js', 'SCSS', 'Testing', 'Figma', 'SQL', 'GraphQL', 'Accessibility', 'CI/CD', 'TypeScript'];

export const users = Array.from({ length: 48 }, (_, index) => {
  const id = index + 1;
  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[(index * 3) % lastNames.length];

  return {
    id,
    name: `${firstName} ${lastName}`,
    email: `${firstName}.${lastName}${id}@acme.dev`.toLowerCase(),
    role: roles[(index * 5) % roles.length],
    team: teams[index % teams.length],
    location: cities[(index * 7) % cities.length],
    active: index % 5 !== 0,
    startedAt: `20${18 + (index % 7)}-0${(index % 9) + 1}-15`,
    skills: [0, 3, 7].map((offset) => skillPool[(index + offset) % skillPool.length]),
    bio: `${firstName} works on the ${teams[index % teams.length]} team and enjoys pairing with new joiners.`,
  };
});
