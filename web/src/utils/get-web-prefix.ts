export function GetWebPrefix() {
  const webappURL: string = import.meta.env.VITE_FRONTEND_URL;
  const webappURLWithoutProtocol = webappURL.replace(/^https?:\/\//, '');
  const webappURLWithSeparator = webappURL.endsWith('/') ? webappURL : `${webappURLWithoutProtocol}/`;
  return webappURLWithSeparator;
}