// L'adresse n'apparaît jamais en clair dans le code ni dans le HTML : elle est stockée en
// morceaux et assemblée seulement quand le visiteur clique pour l'afficher. Ça arrête les
// robots qui cherchent « quelquechose@domaine » dans les pages et les dépôts publics, pas un
// robot qui exécute le JavaScript : c'est un ralentisseur, pas une protection forte.
const LOCAL_PARTS = ['aurelien', 'brillet04']
const DOMAIN_PARTS = ['gmail', 'com']

export function revealEmail() {
  return `${LOCAL_PARTS.join('.')}${String.fromCharCode(64)}${DOMAIN_PARTS.join('.')}`
}
