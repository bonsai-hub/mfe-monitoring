# Changelog

Toutes les évolutions notables de ce projet sont documentées ici.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet suit le [versionnement sémantique](https://semver.org/lang/fr/).

## [0.1.1] - 2027-01-01

### Ajouté

- Inscription du front dans le registre (`msrv-registre`) à chaque déploiement : nom `monitoring`, point d'entrée `/monitoring/remoteEntry.json`, version lue dans le code déployé.

## [0.1.0] - 2027-01-01

### Ajouté

- Dashboard de monitoring, servi sous `/monitoring/` par la passerelle (infra-edge).
- Page « Machine » : processeur, mémoire, disque racine et débit réseau, rafraîchis toutes les 10 secondes (`GET /api/machine/metrics` de `msrv-monitoring`).
- Message d'erreur quand l'API ne répond pas, avec nouvel essai automatique.
- Déploiement sur bonsai : image nginx, réseau `edge`, proxy de l'API vers `msrv-monitoring`.
