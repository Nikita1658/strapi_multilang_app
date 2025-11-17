// lib/strapi.ts
export async function fetchArticles(locale: string) {
    const strapiUrl = process.env.STRAPI_URL;
    const url = `${strapiUrl}/api/articles?populate=localizations`;

    const res = await fetch(url);
    const json = await res.json();

    if (!json.data?.length) return [];

    return normalizeArticles(json.data, locale);
}

function normalizeArticles(data: any[], locale: string) {
    return data.map((item) => {
        // Найти перевод в localizations
        const localized = item.locale === locale
            ? item
            : item.localizations?.find((l: any) => l.locale === locale) || item;

        return {
            id: item.id,
            title: localized.title,
            description: extractDescription(localized.descriptions)
        };
    });
}

function extractDescription(blocks: any[]) {
    if (!Array.isArray(blocks)) return "";
    return blocks
        .map(b => b.children?.map((c: any) => c.text).join("") || "")
        .join("\n");
}
