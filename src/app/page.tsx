import Link from 'next/link';

interface IExamLink {
  href: string;
  title: string;
  topic: string;
  points: number;
}

const exams: IExamLink[] = [
  { href: '/exam-1', title: 'Exam 1: Team directory', topic: 'API consumption + component design', points: 6 },
  { href: '/exam-2', title: 'Exam 2: Orders dashboard', topic: 'Bug fixing (React 18 state and effects)', points: 3 },
  { href: '/exam-3', title: 'Exam 3: Button system', topic: 'Design system with SCSS', points: 1 },
];

export default function Home() {
  return (
    <>
      <h1>Frontend Interview Practice</h1>
      <p>Three exams, 10 points total. Read each exam&apos;s INSTRUCTIONS.md before you start.</p>
      <ul>
        {exams.map((exam) => (
          <li key={exam.href}>
            <Link href={exam.href}>{exam.title}</Link> — {exam.topic} ({exam.points} pts)
          </li>
        ))}
      </ul>
    </>
  );
}
