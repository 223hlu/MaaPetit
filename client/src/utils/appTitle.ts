export const APP_NAME = 'BoBo';

export function appTitle(version?: string) {
  return version ? `${APP_NAME} ${version}` : APP_NAME;
}
