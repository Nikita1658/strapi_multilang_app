import { ReactNode } from "react";

interface Props {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: Props) {
    const { locale } = await params;

    console.log("Layout locale:", locale);

    return (
        <div data-locale={locale}>
            {children}
        </div>
    );
}
