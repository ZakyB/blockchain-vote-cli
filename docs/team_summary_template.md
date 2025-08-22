# Résumé d'équipe — Système de vote (CLI)

## Contexte
- **Objectif :** Contrat de vote on-chain (un vote/adresse, résultats publics).
- **Technos :** Ethereum (Hardhat), Solidity 0.8.28, Ethers v6 (CLI).

## Rôles (exemple)
- **Chef.fe de projet** — coordination.
- **Smart contract** — implémentation `Voting.sol`.
- **Scripts CLI** — `deploy.js`, `vote.js`, `results.js`, `close.js`, `status.js`.
- **Tests** — `test/Voting.test.js`.
- **Documentation** — README + ce résumé.

## Qui a fait quoi ?
- Nom 1 — [rôle] — tâches réalisées
- Nom 2 — [rôle] — tâches réalisées
- Nom 3 — [rôle] — tâches réalisées

## Décisions clés
- Candidats passés au déploiement (env `CANDIDATES` ou par défaut).
- 1 vote par adresse (`hasVoted`), fermeture par `owner`.
- Résultats via `getResults()` (noms + décomptes).

## Résultats (exemple)
```
=== Final Results ===
Alice: 1 vote(s)
Bob: 2 vote(s)
Charlie: 1 vote(s)
```

## Limites / Améliorations
- Pas de whitelist d'électeurs.
- Pas de fenêtre temporelle on-chain.
- Pas de secret ballot.
