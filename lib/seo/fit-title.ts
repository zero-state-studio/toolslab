import type { Metadata } from 'next';

/** Width Google shows before truncating a title in the results page. */
const MAX_TITLE_LENGTH = 60;
const BRAND_SUFFIX = ' | ToolsLab';

/**
 * Returns a page title that keeps the brand suffix only when it fits.
 *
 * The root layouts append " | ToolsLab" through a title template. For titles
 * that are already close to the limit, the suffix pushed the result past what
 * Google displays, so the keyword-bearing part got truncated. In that case the
 * title is returned as `absolute`, which bypasses the template.
 */
export function fitTitle(title: string): NonNullable<Metadata['title']> {
  return title.length + BRAND_SUFFIX.length > MAX_TITLE_LENGTH
    ? { absolute: title }
    : title;
}
