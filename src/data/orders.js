const statuses = ['pending', 'shipped', 'delivered'];
const customers = ['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Hooli', 'Stark Ind.', 'Wayne Ent.'];

export const orders = Array.from({ length: 30 }, (_, index) => ({
  id: `ORD-${1000 + index}`,
  customer: customers[index % customers.length],
  status: statuses[index % statuses.length],
  total: Math.round(((index * 37) % 500) + 20.5),
}));
