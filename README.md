# Jurisprudence du jour

Application web statique HTML/CSS/JavaScript, préparée pour Capacitor. La racine du dépôt est la source officielle. `www/` est un dossier généré; ne pas y modifier les fichiers directement.

## Prérequis

- Node.js 24 ou ultérieur et npm.
- Pour créer/compiler/signer l’application iOS : un Mac avec Xcode 27 ou ultérieur et les outils en ligne de commande Xcode.

Capacitor 9 cible iOS 16 ou ultérieur. La compilation iOS n’est pas réalisable depuis Linux/VS Code seul.

## Préparer les fichiers web

```sh
npm ci
npm test
npm run build:web
```

Le script copie une liste explicite de fichiers racine dans `www/` et y ajoute le bridge natif compilé pour Safari/iOS 16. Le HTML et le code de l’application sont embarqués. Une feuille de style Google Fonts et ses fichiers de polices sont toutefois chargés depuis `fonts.googleapis.com` et `fonts.gstatic.com` lorsque le réseau est disponible; les polices système servent de remplacement hors ligne.

## Générer et ouvrir le projet iOS (sur Mac)

Après avoir cloné le dépôt sur Mac et installé les dépendances :

```sh
npx cap add ios --packagemanager SPM
npm run cap:sync:ios
npm run cap:open:ios
```

La configuration Capacitor est dans `capacitor.config.json`; son `webDir` est `www`. Swift Package Manager (SPM) est explicitement choisi pour éviter d’exiger CocoaPods. Le projet natif `ios/` est généré par Capacitor sur Mac puis doit être conservé dans le dépôt pour les compilations suivantes. Utilisez toujours `npm run cap:sync:ios` après une modification web ou de dépendances natives.

Avant publication, confirmez l’identifiant `fr.toudet.jurisprudence`, les paramètres de signature, les assets d’icône iOS et les métadonnées App Store Connect.

## Contenu et mode hors ligne

L’application embarque un jeu de données de secours. À l’ouverture, elle tente de récupérer uniquement le JSON depuis :

```text
https://toudet.github.io/jurisprudence/arrets.json
```

Les données reçues sont validées avant affichage, doivent conserver les identifiants et les dates ISO du corpus embarqué, et sont enregistrées dans IndexedDB. En cas d’absence de réseau, de données invalides ou d’un déploiement GitHub Pages plus ancien que l’application, celle-ci utilise le dernier corpus compatible, puis le corpus embarqué. Les ressources nécessaires à l’interface restent dans l’application. Les liens vers les décisions et les polices Google nécessitent une connexion.

Pour mettre à jour le contenu, modifiez `arrets.json` à la racine puis exécutez `npm run build:web`. Cette commande régénère `data.js` comme jeu de secours identique et prépare `www/`; publiez ensuite les changements de la racine sur GitHub Pages. `curriculum.js` ne contient que les remappages d’identifiants nécessaires à la conservation de la progression. Les changements de code ou de fonctionnalités requièrent une nouvelle version de l’application.

## Notifications et sauvegarde de progression

Dans Capacitor, les rappels quotidiens sont planifiés localement sur l’appareil; aucun serveur de notifications n’est utilisé. Dans la PWA, la notification web actuelle ne peut être vérifiée qu’avec la page active.

La progression demeure locale et n’est pas synchronisée sur un serveur. Au premier lancement de cette version, les données de l’ancienne clé sont copiées vers une nouvelle clé sans supprimer l’original. Si les données sont illisibles, si le stockage échoue ou si une autre version a modifié la progression, l’application signale le problème et évite de remplacer silencieusement la sauvegarde. Exportez régulièrement une sauvegarde JSON : le Web la télécharge, l’application iOS la partage, puis un fichier ou son contenu peut être restauré sur un autre appareil. L’import remplace la progression locale après confirmation.