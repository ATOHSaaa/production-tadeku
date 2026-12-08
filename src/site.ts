export const SITE_NAME = 'TADEKU WORKS';

export const SITE_TAGLINE =
  'Webを中心にさまざまなクリエイティブを提供する制作プロダクション';

export function pageTitle(page: string) {
  return `${page} - ${SITE_NAME}`;
}

export const HOME_PAGE_TITLE = `${SITE_NAME} - ${SITE_TAGLINE}`;