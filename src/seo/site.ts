import { LOCALE_META, LOCALES, type Locale } from "../lib/i18n";

export const SITE = "https://typeittestit.com";
export const BRAND = "GOATTYPE";
/** Names people really search for; the Japanese ones come from Search Console. */
export const BRAND_NAMES = ["GOAT TYPE", "TypeItTestIt", "ゴットタイピング", "タイピングゴット"];

type Node = Record<string, unknown>;
const id = (name: string) => `${SITE}/#${name}`;

/** One connected description of the site, shared by every page. */
export function siteNodes(): Node[] {
  return [
    { "@type": "Organization", "@id": id("organization"), name: BRAND, alternateName: BRAND_NAMES, url: `${SITE}/`, logo: { "@type": "ImageObject", url: `${SITE}/icon-512.png`, width: 512, height: 512 }, email: "hello@typeittestit.com" },
    { "@type": "WebSite", "@id": id("website"), name: BRAND, alternateName: BRAND_NAMES, url: `${SITE}/`, inLanguage: LOCALES.map((l) => LOCALE_META[l].htmlLang), publisher: { "@id": id("organization") } },
  ];
}

export interface PageInfo { path: string; title: string; description: string; locale: Locale; type?: string; modified?: string; crumbs?: Array<[name: string, path: string]> }

export function pageNodes(page: PageInfo): Node[] {
  const url = SITE + page.path, out: Node[] = [{
    "@type": page.type ?? "WebPage", "@id": `${url}#webpage`, url, name: page.title, description: page.description, inLanguage: LOCALE_META[page.locale].htmlLang,
    isPartOf: { "@id": id("website") }, ...(page.modified ? { dateModified: page.modified } : {}), ...(page.crumbs?.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
  }];
  if (page.crumbs?.length) out.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: page.crumbs.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })) });
  return out;
}

/** The free web app on a page: the typing test or the keyboard test. */
export function appNode(o: { path: string; name: string; alternateName?: readonly string[]; description: string; locale: Locale; features: readonly string[] }): Node {
  return {
    "@type": "WebApplication", "@id": `${SITE + o.path}#app`, name: o.name, ...(o.alternateName?.length ? { alternateName: o.alternateName } : {}), url: SITE + o.path, description: o.description, inLanguage: LOCALE_META[o.locale].htmlLang,
    applicationCategory: "EducationalApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript", isAccessibleForFree: true, featureList: o.features, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@id": id("organization") },
  };
}

/** Questions and answers, as they stand on the page. */
export const faqNode = (path: string, faq: Array<[string, string]>): Node => ({ "@type": "FAQPage", "@id": `${SITE}${path}#faq`, mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) });

export function articleNode(o: { path: string; title: string; description: string; locale: Locale; published: string; modified: string; type?: string }): Node {
  return {
    "@type": o.type ?? "Article", "@id": `${SITE + o.path}#article`, headline: o.title, description: o.description, inLanguage: LOCALE_META[o.locale].htmlLang, datePublished: o.published, dateModified: o.modified,
    mainEntityOfPage: { "@id": `${SITE + o.path}#webpage` }, author: { "@id": id("organization") }, publisher: { "@id": id("organization") }, image: `${SITE}/og/${o.locale}.jpg`,
  };
}
