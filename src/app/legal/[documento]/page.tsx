import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contactEmail } from "@/lib/diagnostic";
import { legalDocuments } from "@/lib/legal";

type Props = { params: Promise<{ documento: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return legalDocuments.map(({ slug }) => ({ documento: slug }));
}

async function getDocument({ params }: Props) {
  const { documento } = await params;
  const document = legalDocuments.find(({ slug }) => slug === documento);
  if (!document) notFound();
  return document;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const document = await getDocument(props);
  return { title: document.title };
}

export default async function LegalPage(props: Props) {
  const { title, text } = await getDocument(props);

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-5 leading-relaxed text-muted">{text}</p>
      <p className="mt-3 leading-relaxed text-muted">
        Para solicitar la documentación vigente o hacer una consulta, escribe a{" "}
        <a className="text-signal underline underline-offset-4" href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
    </article>
  );
}
