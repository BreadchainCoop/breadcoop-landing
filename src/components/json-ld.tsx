/**
 * schema.org JSON-LD script. Escapes `<` so page text can't close the tag,
 * as the Next.js JSON-LD guide recommends.
 * https://nextjs.org/docs/app/guides/json-ld
 */
const JsonLd = ({ data }: { data: unknown }) => (
	<script
		type="application/ld+json"
		dangerouslySetInnerHTML={{
			__html: JSON.stringify(data).replace(/</g, "\\u003c"),
		}}
	/>
);

export default JsonLd;
