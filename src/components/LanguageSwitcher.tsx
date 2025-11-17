'use client';
import { usePathname, useRouter } from 'next/navigation';

const locales = ['ru', 'en', 'kk'];

export default function LanguageSwitcher() {
    const router = useRouter();
    const pathname = usePathname();

    return (
        <div className="flex gap-2">
            {locales.map((loc) => (
                <button
                    key={loc}
                    onClick={() => {
                        router.push(pathname.replace(/^\/(ru|en|kk)/, `/${loc}`));
                    }}
                >
                    {loc.toUpperCase()}
                </button>
            ))}
        </div>
    );
}
