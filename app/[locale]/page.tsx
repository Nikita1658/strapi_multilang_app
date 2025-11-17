import { fetchArticles } from "@/lib/strapi";
import LanguageSwitcher from "@/src/components/LanguageSwitcher";

interface Article {
    id: number;
    title: string;
    description: string;
}

interface PageProps {
    params: Promise<{ locale: string }>;
}

export default async function Page({ params }: PageProps) {
    const { locale } = await params;  // <-- ОБЯЗАТЕЛЬНО await

    console.log("=== Render page for locale:", locale, "===");

    const articles: Article[] = await fetchArticles(locale);
    console.log("Articles fetched:", articles);

    return (
        <main className="container mx-auto p-4">
            <div className="flex justify-end mb-4">
                <LanguageSwitcher />
            </div>

            <h1 className="text-2xl font-bold mb-4">Articles ({locale})</h1>
            <ul className="space-y-8">
                {articles.length ? (
                    articles.map(({ id, title, description }) => (
                        <li key={id} className="border-b pb-4">
                            <h2 className="text-xl font-semibold">{title}</h2>
                            <p className="my-2">{description}</p>
                        </li>
                    ))
                ) : (
                    <p>Нет данных</p>
                )}
            </ul>
        </main>
    );
}
