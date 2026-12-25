import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, programs } from "../courses";

const items = [...courses, ...programs];
export function generateStaticParams() { return items.map(({ slug }) => ({ slug })); }
export const dynamicParams = false;
export default async function TrainingDetail({ params }) {
  const { slug } = await params;
  const item = items.find(course => course.slug === slug);
  if (!item) notFound();
  return <main className="container subpage"><p className="breadcrumb"><Link href="/training">Training</Link> / {item.title}</p><section className="stay-tuned"><span className="coming-symbol" aria-hidden="true">↗</span><h1>Stay tuned!</h1><h2>{item.title}</h2><p>This training offering is not available yet. More information will be added soon.</p><Link className="primary-button" href="/training">← Back to training</Link></section></main>;
}
