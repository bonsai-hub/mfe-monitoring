# mfe-monitoring

Dashboard de monitoring de l'écosystème bonsai. Micro-frontend Angular (Native Federation, ADR 0013), servi sous `/monitoring/` par la passerelle.

Fiche : `docs/architecture/fronts/mfe-monitoring.md` (dépôt `docs`). Il ne stocke aucune donnée : il interroge `msrv-monitoring`.

## Fonctionnement

- La page « Machine » affiche le processeur, la mémoire, le disque racine et le débit réseau.
- Elle appelle `GET api/machine/metrics` (relatif à `/monitoring/`), rafraîchi toutes les 10 secondes.
- nginx (dans l'image) relaie `/monitoring/api/` vers `msrv-monitoring:3000/api/` sur le réseau `edge`.

## Développement

```bash
npm install
npm start      # ng serve : l'API n'est pas jointe en local, la page affiche une erreur
npm run build  # build de production sous /monitoring/ (dist/browser)
npm test       # tests unitaires (Vitest)
npm run lint
npm run format:check
npm run deps:check
```

## Déploiement

- `ci.yml` vérifie le code sur chaque PR et push.
- `ci-deploy.yml` valide le compose et l'image sur chaque PR, puis déploie sur bonsai à chaque push sur `main` (donc après le merge d'une release).
- Premier déploiement : le dépôt doit être cloné sur bonsai dans `/opt/bonsai/mfe-monitoring` (runbook 10).
- Secrets du dépôt : `TS_AUTHKEY`, `DEPLOY_HOST_FINGERPRINT` (les autres viennent de l'organisation).

## Statut

Page « Machine » en place. Restent à faire : logs, traces, historique des déploiements, et l'enregistrement du front dans le registre (`msrv-registre`) pour que le shell le charge.
