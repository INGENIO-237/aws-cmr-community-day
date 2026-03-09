import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import LayoutContent from "../../components/layout-content";
import { locales } from '@/lib/i18n'

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: {
        default: "AWS Community Day Cameroon 2025",
        template: "%s | AWS Community Day Cameroon 2025"
    },
    description: "Join AWS Community Day Cameroon 2025 for inspiring talks, hands-on workshops, and networking with cloud enthusiasts. Learn from AWS experts and community leaders.",
    keywords: ["AWS", "Amazon Web Services", "Cloud Computing", "Cameroon", "Community Day", "Tech Conference", "AWS Community", "Cloud", "DevOps", "Serverless"],
    authors: [{ name: "AWS Community Cameroon" }],
    creator: "AWS Community Cameroon",
    publisher: "AWS Community Cameroon",
    metadataBase: new URL('https://communityday.awscmr.com'),
    alternates: {
        canonical: '/',
        languages: {
            'en': '/en',
            'fr': '/fr',
        },
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://communityday.awscmr.com",
        title: "AWS Community Day Cameroon 2025",
        description: "Join AWS Community Day Cameroon 2025 for inspiring talks, hands-on workshops, and networking with cloud enthusiasts.",
        siteName: "AWS Community Day Cameroon 2025",
        images: [
            {
                url: "/en/logo.png",
                width: 1200,
                height: 630,
                alt: "AWS Community Day Cameroon 2025",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AWS Community Day Cameroon 2025",
        description: "Join AWS Community Day Cameroon 2025 for inspiring talks, hands-on workshops, and networking with cloud enthusiasts.",
        images: ["/en/logo.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    verification: {
        google: 'your-google-verification-code',
    },
};

// Generate static params for all locales
export async function generateStaticParams() {
    return locales.map((locale) => ({ lang: locale }))
}

export default async function RootLayout({ children, params }) {
    // Await params to fix the async warning
    const { lang } = await params

    return (
        <html lang={lang} suppressHydrationWarning>
        <head>
            <link rel="manifest" href="/manifest.json" />
            <meta name="theme-color" content="#FF9900" />
        </head>
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LayoutContent lang={lang}>
            {children}
        </LayoutContent>
        </body>
        </html>
    );
}