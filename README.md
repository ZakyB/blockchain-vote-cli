# Système de vote — CLI only (Hardhat + Solidity)

Aucun frontend. Tout se fait en ligne de commande.

## Installation
```bash
npm install
npx hardhat compile
```

## Utilisation
### Terminal A (réseau local)
```bash
npx hardhat node
```

### Terminal B (déployer)
```bash
npx hardhat run scripts/deploy.js --network localhost
# ou
CANDIDATES="Marie,Jean,Zoe" npx hardhat run scripts/deploy.js --network localhost
```

### Voter
```bash
VOTING_ADDR=0x... CANDIDATE=1 FROM_INDEX=2 npx hardhat run scripts/vote.js --network localhost
```

### Résultats
```bash
VOTING_ADDR=0x... npx hardhat run scripts/results.js --network localhost
```

### Statut
```bash
VOTING_ADDR=0x... npx hardhat run scripts/status.js --network localhost
```

### Fermer (owner)
```bash
VOTING_ADDR=0x... npx hardhat run scripts/close.js --network localhost
```

### Démo complète
```bash
npx hardhat run scripts/simulate.js --network localhost
```

## Dépannage
- Restez dans le dossier du projet (présence de `hardhat.config.js`).
- Versions compatibles déjà fixées dans `package.json`.
