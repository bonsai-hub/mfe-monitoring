# Changelog

Toutes les évolutions notables de ce projet sont documentées ici.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet suit le [versionnement sémantique](https://semver.org/lang/fr/).

## [0.2.1] - 2027-01-01

### Modifié

- Le front ne porte plus de coquille (menu, en-tête, pied de page) : c'est celle du shell. La page /monitoring est servie par le shell.

## [0.2.0] - 2027-01-01

### Modifié

- La page du dashboard est exposée par Native Federation (module `./Page`) : le shell la charge à la route `/monitoring`. Le remote garde sa coquille autonome sur `/monitoring/`.
- L'appel API utilise un chemin absolu (`/monitoring/api/machine/metrics`), valable quelle que soit la page où le dashboard est affiché.

## [0.1.1] - 2027-01-01

### Ajouté

- Inscription du front dans le registre (`msrv-registre`) à chaque déploiement : nom `monitoring`, point d'entrée `/monitoring/remoteEntry.json`, version lue dans le code déployé.

## [0.1.0] - 2027-01-01

### Ajouté

- Dashboard de monitoring, servi sous `/monitoring/` par la passerelle (infra-edge).
- Page « Machine » : processeur, mémoire, disque racine et débit réseau, rafraîchis toutes les 10 secondes (`GET /api/machine/metrics` de `msrv-monitoring`).
- Message d'erreur quand l'API ne répond pas, avec nouvel essai automatique.
- Déploiement sur bonsai : image nginx, réseau `edge`, proxy de l'API vers `msrv-monitoring`.
