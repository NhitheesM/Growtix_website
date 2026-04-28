export function OrganizationJsonLd() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Growtix by Speedocode Systems',
        url: 'https://speedocodesystems.online',
        logo: 'https://speedocodesystems.online/favicon.svg',
        description: 'Shopify Growth Operators — We build and operate full-funnel growth engines for Shopify brands. Ads, CRO, and retention systems that scale revenue profitably.',
        sameAs: [],
        contactPoint: {
            '@type': 'ContactPoint',
            email: 'speedocode.systems@gmail.com',
            contactType: 'customer service',
        },
        serviceType: [
            'Shopify Growth Operations',
            'Meta & Google Ads Management',
            'Conversion Rate Optimization',
            'Email & SMS Retention Marketing',
        ],
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    )
}

export function WebsiteJsonLd() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Growtix by Speedocode Systems',
        url: 'https://speedocodesystems.online',
        potentialAction: {
            '@type': 'SearchAction',
            target: 'https://speedocodesystems.online/?q={search_term_string}',
            'query-input': 'required name=search_term_string',
        },
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    )
}

export function LocalBusinessJsonLd() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'Growtix by Speedocode Systems',
        url: 'https://speedocodesystems.online',
        email: 'speedocode.systems@gmail.com',
        priceRange: '$$',
        image: 'https://speedocodesystems.online/favicon.svg',
        description: 'Shopify Growth Operators — full-funnel growth engine for ecommerce brands. Meta Ads, Google Ads, CRO, email marketing, and retention strategy.',
        areaServed: {
            '@type': 'Place',
            name: 'India',
        },
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Shopify Growth Services',
            itemListElement: [
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'Acquisition (Ads Management)',
                        description: 'Meta Ads, Google Ads, creative testing, and audience building for Shopify stores',
                    },
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'Conversion Rate Optimization',
                        description: 'Landing pages, product page optimization, AOV optimization, checkout flow improvement',
                    },
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'Retention Marketing',
                        description: 'Klaviyo email flows, SMS marketing, repeat purchase strategy, loyalty programs',
                    },
                },
            ],
        },
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    )
}
