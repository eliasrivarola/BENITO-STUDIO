/**
 * Inserta datos estructurados (schema.org) como <script type="application/ld+json">.
 * Recibe una o varias entidades; si son varias, van juntas en un @graph.
 * Se escapan los "<" para que el texto nunca pueda cerrar el <script>.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  const payload = Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data } : { "@context": "https://schema.org", ...data };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }} />;
}
