import { type ArsenalCategory, type ArsenalTool } from '../data/arsenal';
import { type IntelArticle, type IntelCategory } from '../data/intel';
import { type NavSection } from '../data/navigation';

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function filterArsenalTools(
  tools: ArsenalTool[],
  category: ArsenalCategory,
  searchQuery: string
): ArsenalTool[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return tools.filter((tool) => {
    const matchesCategory =
      category === 'ALL' || tool.categories.includes(category);
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      tool.name.toLowerCase().includes(normalizedQuery) ||
      tool.description.toLowerCase().includes(normalizedQuery) ||
      tool.primaryCategoryLabel.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function countArsenalByCategory(
  tools: ArsenalTool[],
  category: ArsenalCategory
): number {
  if (category === 'ALL') {
    return tools.length;
  }
  return tools.filter((tool) => tool.categories.includes(category)).length;
}

export function filterIntelArticles(
  articles: IntelArticle[],
  category: IntelCategory,
  searchQuery: string
): IntelArticle[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return articles.filter((article) => {
    const matchesCategory =
      category === 'All' || article.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.summary.toLowerCase().includes(normalizedQuery) ||
      article.technologies.some((tech) =>
        tech.toLowerCase().includes(normalizedQuery)
      )
    );
  });
}

export function filterNavigationCommands(
  sections: NavSection[],
  query: string
): NavSection[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return sections;
  }

  return sections.filter(
    (section) =>
      section.label.toLowerCase().includes(normalizedQuery) ||
      section.command.toLowerCase().includes(normalizedQuery) ||
      section.description.toLowerCase().includes(normalizedQuery)
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  input: ContactFormInput
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Enter your name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Enter a clear subject (at least 3 characters).';
  }

  if (message.length < 10) {
    errors.message = 'Provide a message of at least 10 characters.';
  }

  return errors;
}

export function buildMailtoHref(
  recipient: string,
  input: ContactFormInput
): string {
  const subject = encodeURIComponent(`[MOTHEE Portfolio] ${input.subject.trim()}`);
  const body = encodeURIComponent(
    `From: ${input.name.trim()} (${input.email.trim()})\n\n${input.message.trim()}`
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export function formatDispatchClipboardText(input: ContactFormInput): string {
  return [
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Subject: ${input.subject.trim()}`,
    '',
    input.message.trim(),
  ].join('\n');
}
