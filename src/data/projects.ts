import { getCollection } from 'astro:content';

export type Locale = 'pt' | 'en';

export function projectHref(locale: Locale, slug: string) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return `${base}${locale === 'en' ? 'en/' : ''}projects/${slug}/`;
}

export async function getCaseStudyPages(locale: Locale) {
  const entries = (await getCollection('projects', ({ data }) => data.caseStudy)).filter((entry) => entry.body?.trim());
  return entries.filter((entry) => entry.data.locale === locale).map((project) => {
    const slug = project.id.split('/').at(-1) ?? project.id;
    const translationKey = project.data.translationKey ?? slug;
    const translation = entries.find((entry) => entry.data.locale !== locale && (entry.data.translationKey ?? entry.id.split('/').at(-1)) === translationKey);
    const translatedSlug = translation?.id.split('/').at(-1);
    return {
      params: { slug },
      props: {
        project,
        alternateHref: translation && translatedSlug ? projectHref(translation.data.locale, translatedSlug) : undefined,
      },
    };
  });
}

// Projetos em destaque (grelha), por esta ordem. Os restantes aparecem em "Outros projetos".
export const highlightKeys = ['pedro-pires', 'amolador-video', 'ai-command-center', 'product-stage', 'ai-growth-studio', 'post-studio', 'capitulo', 'frameflow-studio'];

// Uma linha por projeto na lista "Outros projetos" (chave = translationKey ou slug).
export const otherProjectSummaries: Record<Locale, Record<string, string>> = {
  pt: {
    'ai-repositioning': 'estudo de reposicionamento profissional com IA, do diagnóstico à proposta de valor.',
    'pedro-pires-video': 'vídeo de divulgação para o website e trabalho de ilustração de Pedro Pires.',
    'marketing-dashboard': 'painel de campanhas com 8 indicadores, filtros, gráficos e exportação CSV, com dados fictícios.',
    'coreto': 'plataforma web com CMS para o setor associativo.',
    'cartaz': 'ferramenta web para gerar cartazes e peças gráficas.',
    'smart-clinic-assistant': 'demonstração de gestão de pedidos com pesquisa, filtros e estados.',
    'business-website': 'site de 4 páginas para um atelier fictício, com formulário validado.',
    'content-assistant': 'ferramenta de planeamento editorial, do briefing ao calendário.',
    'brief-to-campaign': 'ferramenta de demonstração que transforma um briefing e regras de tom de voz em peças multicanal prontas a rever, com dados fictícios.',
    'notes-to-report': 'ferramenta de demonstração que transforma notas soltas de equipa num resumo executivo semanal estruturado, com dados fictícios.',
  },
  en: {
    'ai-repositioning': 'professional repositioning study with AI, from diagnosis to value proposition.',
    'pedro-pires-video': 'promotional video for Pedro Pires’s website and illustration work.',
    'marketing-dashboard': 'a campaign dashboard with 8 metrics, filters, charts and CSV export, using fictional data.',
    'coreto': 'a web platform with a CMS for community associations.',
    'cartaz': 'a web tool for generating posters and graphic pieces.',
    'smart-clinic-assistant': 'a request-management demo with search, filters and statuses.',
    'business-website': 'a four-page website for a fictional studio, with a validated form.',
    'content-assistant': 'an editorial planning tool, from brief to calendar.',
    'brief-to-campaign': 'a demo tool that turns a brief and tone-of-voice rules into multi-channel campaign pieces ready for human review, using fictional data.',
    'notes-to-report': 'a demo tool that turns raw team notes into a structured weekly executive summary, using fictional data.',
  },
};

export async function getProjects(locale: Locale) {
  const entries = await getCollection('projects', ({ data }) => data.locale === locale);
  const order = [...highlightKeys, 'ai-repositioning', 'pedro-pires-video', 'brief-to-campaign', 'notes-to-report', 'marketing-dashboard', 'cartaz', 'coreto', 'smart-clinic-assistant', 'business-website', 'content-assistant'];
  const position = (entry: (typeof entries)[number]) => {
    const key = entry.data.translationKey ?? entry.id.split('/').at(-1);
    const index = key ? order.indexOf(key) : -1;
    return index === -1 ? order.length : index;
  };
  entries.sort((a, b) => position(a) - position(b) || a.data.title.localeCompare(b.data.title, locale));
  return entries.map(({ id, data, body }) => ({
    slug: id.split('/').at(-1)?.replace(/\.md$/, '') ?? id,
    key: data.translationKey ?? id.split('/').at(-1)?.replace(/\.md$/, '') ?? id,
    ...data,
    caseStudy: data.caseStudy && Boolean(body?.trim()),
  }));
}
