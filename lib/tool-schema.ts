// lib/tool-schema.ts
import { getToolById } from '@/lib/tools';
import { getToolLongTailKeywords } from '@/lib/tools-seo';
import { loadToolTranslation } from '@/lib/i18n/load-tools';
import type { Locale } from '@/lib/i18n/config';

const localeToLanguageTag: Record<string, string> = {
  en: 'en',
  it: 'it',
  es: 'es',
  fr: 'fr',
  de: 'de',
  pt: 'pt',
};

export async function generateToolSchema(toolId: string, locale: Locale = 'en') {
  const tool = getToolById(toolId);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://toolslab.dev';

  if (!tool) {
    return null;
  }

  // Load SEO data in the correct locale
  const seo = await loadToolTranslation(locale, toolId);

  if (!seo || !seo.pageDescription) {
    return null;
  }

  const localePath = locale === 'en' ? '' : `/${locale}`;
  const toolUrl = `${baseUrl}${localePath}${tool.route}`;
  const categoryName = tool.categories[0] || 'dev';
  const inLanguage = localeToLanguageTag[locale] || 'en-US';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      // Main WebApplication schema
      {
        '@type': 'WebApplication',
        '@id': `${toolUrl}#webapp`,
        name: tool.name,
        description: seo.pageDescription,
        url: toolUrl,
        applicationCategory: 'DeveloperApplication',
        applicationSubCategory: categoryName,
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        permissions: 'no-permissions-required',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
        author: {
          '@type': 'Organization',
          '@id': `${baseUrl}#organization`,
          name: 'ToolsLab',
          url: baseUrl,
          logo: {
            '@type': 'ImageObject',
            url: `${baseUrl}/icon-512.png`,
            width: 512,
            height: 512,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': toolUrl,
        },
        featureList: seo.tagline,
        keywords: [...tool.keywords, ...getToolLongTailKeywords(toolId)].join(', '),
        datePublished: '2025-01-01',
        dateModified: '2025-01-15T00:00:00.000Z',
        inLanguage,
      },

      // BreadcrumbList schema
      {
        '@type': 'BreadcrumbList',
        '@id': `${toolUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: baseUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tools',
            item: `${baseUrl}/tools`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: formatCategoryName(categoryName),
            item: `${baseUrl}/category/${categoryName}`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: tool.name,
            item: toolUrl,
          },
        ],
      },

      // SoftwareApplication schema (additional coverage)
      {
        '@type': 'SoftwareApplication',
        '@id': `${toolUrl}#software`,
        name: tool.name,
        description: seo.pageDescription,
        url: toolUrl,
        applicationCategory: 'WebApplication',
        operatingSystem: 'Cross-platform',
        softwareRequirements: 'Web Browser',
        memoryRequirements: '< 10MB',
        storageRequirements: '0MB',
        softwareVersion: '1.0',
        releaseNotes: `${tool.name} - Free online tool`,
        downloadUrl: toolUrl,
        installUrl: toolUrl,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
    ],
  };
}

function formatCategoryName(slug: string): string {
  const categoryMap: Record<string, string> = {
    data: 'Data & Conversion',
    encoding: 'Encoding & Security',
    text: 'Text & Format',
    generators: 'Generators',
    web: 'Web & Design',
    dev: 'Developer Utilities',
    formatters: 'Code Formatters',
  };

  return (
    categoryMap[slug] ||
    slug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')
  );
}
