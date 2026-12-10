/**
 * Résout un fichier situé dans /public en chemin compatible à la fois
 * en développement local et sur GitHub Pages (sous-chemin /<repo>/).
 */
export function publicAsset(assetPath: string): string {
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = assetPath.replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}
