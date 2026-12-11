# **Semaine 3 — Comprendre le réseau P2P d'Ethereum**

Aujourd'hui, nous allons étudier comment les nœuds Ethereum communiquent entre eux, découvrent d'autres nœuds, établissent des connexions et partagent les transactions et les blocs.

L'objectif est de comprendre **comment un nœud Geth découvre les autres nœuds du réseau Ethereum et échange des informations avec eux.**

C'est une étape importante pour comprendre ton projet EVA-Guard, car la surveillance du réseau P2P permet notamment de détecter des attaques comme l'Eclipse Attack.

## **1. Qu'est-ce qu'un réseau P2P ?**

P2P signifie *Peer-to-Peer* (pair à pair).

C'est une architecture réseau dans laquelle les machines communiquent directement entre elles, sans dépendre obligatoirement d'un serveur central.

Dans Ethereum, chaque nœud peut communiquer avec plusieurs autres nœuds.

[What is Network Architecture? Types, Models, FAQs](https://images.openai.com/static-rsc-4/r4JGUMtzKzyPwJoXcUVC6NeKB128OWeRuaoe0PR8gTQQuci3tjN_hH-4ZmRYt3r-_7l_b_rQ9nZC2sbtc0nN6U1T0zuRVMOAifeRS_j58_FKHvdt1iXpCBnCV5kc1shFEGV8FSbpVe02rv8kBaggPM--U1IvxKXUAXeR6ydnyC8?purpose=inline)

[unstop.com](https://unstop.com/blog/what-is-network-architecture?utm_source=chatgpt.com)

### **Architecture client-serveur vs P2P**

**Client-Serveur**

[Principe général d’un environnement Client/Serveur | Coopernet](https://images.openai.com/static-rsc-4/ziE9-xchNc3O40cnaQHoLxG3z6ez6knzu3nN3AuGfuwEgDNKPfbZMuXBRVsbbVI9gzcIflpUuGp8oOQ9QpuWtBEO99tZISABhFEB7RFwE6OP9GvQ_vrFZ1tdYUcAtXODNtbnDR40S-qWbeuZ6RW1sp9Ooz0VkKoQBPfFUWKgDzs?purpose=inline)

Un serveur central distribue les informations aux clients.

**Peer-to-Peer**

[Distributed Computing System Models - GeeksforGeeks](https://images.openai.com/static-rsc-4/gxw7eAhIyM5rVeukk2EOPUfJ6rg03gEnK6PlJXj56ebRX1rH2eBdr1KbjZATCwodA-ykvtIZrjobOghiALO5N6tK2ezls8kphFMDqqgSfLeWwicVV-dI6Ctd4iJ3VQV-YWqPxRxiBsk2vJXOunVYU_il5_lQs8rTP1E-Y1Jlsgs?purpose=inline)

Les nœuds communiquent directement entre eux.

### **Exemple avec Ethereum**

Imaginons un réseau composé de 5 nœuds :

- Node A connaît Node B et Node C.
- Node B connaît Node A et Node D.
- Node C connaît Node A et Node E.
- Node D connaît Node B et Node E.
- Node E connaît Node C et Node D.

Chaque nœud possède plusieurs connexions vers d'autres nœuds.

**Attention :** tous les nœuds Ethereum ne sont pas obligés d'être directement connectés entre eux. Ils construisent progressivement leur propre ensemble de connexions.

## **2. Architecture P2P d'Ethereum**

Ethereum utilise plusieurs mécanismes et protocoles pour organiser les communications.

[CMES | Free Full-Text | “Half of the Node Records Are Forged?”: The Problem of Node Records Forgery in Ethereum Network](https://images.openai.com/static-rsc-4/PwgKoAAQskFEjg8Mo2sUrlwmJRgRjVC61BBhyU3sp_9V_UX3-cJVPrVDZjqzTM6EyNZAuzQSFSuLDA2AVDlpDdKvMzWYtDkX7Gw83kuQmEBL4_d4gPfJqDxElzWCwvq2deEp7m1B-CB4TYHlVSg_UIWw3ng5h5dA2p6fGPga0E8?purpose=inline)

[techscience.com](https://www.techscience.com/CMES/v138n2/54615/html?utm_source=chatgpt.com)

Voici les éléments importants :

| Élément        | Rôle                                          |
| -------------- | --------------------------------------------- |
| Peer Discovery | Découvrir les autres nœuds                    |
| Node ID        | Identifier un nœud                            |
| devp2p         | Ensemble de protocoles de communication P2P   |
| RLPx           | Transport sécurisé des communications         |
| ETH Protocol   | Échanger les données de la couche d'exécution |
| Gossip         | Propager les transactions et les informations |

Nous allons les étudier un par un.

## **3. Peer Discovery — Découverte des nœuds**

**Problème :** lorsque tu démarres Geth sur ton ordinateur, comment connaît-il les autres nœuds Ethereum ?

Il ne connaît pas automatiquement toutes les machines du réseau.

Il doit commencer par découvrir des pairs (*peers*).

### **3.1. Les mécanismes de découverte**

Ethereum utilise notamment le protocole Discovery v4 et Discovery v5.

Dans le réseau d'exécution Ethereum, Geth utilise historiquement Discovery v4, tandis que Discovery v5 est également utilisé dans l'écosystème Ethereum, notamment pour d'autres services.

Le processus simplifié :

1. Geth démarre.
2. Il charge des informations sur des nœuds connus (bootnodes).
3. Il contacte ces nœuds.
4. Il reçoit des informations sur d'autres nœuds.
5. Il essaie de se connecter à de nouveaux pairs.

[Understanding Ethereum’s P2P Network | by Larry Hu | Shyft Network | Medium](https://images.openai.com/static-rsc-4/AX0yaN4Ct4oBwM53ddO0k8Smf946bA2kmVFn6DJ4fzavsriVzqhkzjX1iL-pVHd04uOaD_JdUS8q2QqpLL6VK6MWt5QrHeR8xHrQBtf2BDioo49brVih_zc7gi57FJkUX_uy3yxk2Jd8dOoNbm41qynDlPL-w7u9oTtzj3AcCsc?purpose=inline)

[medium.com](https://medium.com/shyft-network/understanding-ethereums-p2p-network-86eeaa3345?utm_source=chatgpt.com)

### **3.2. C'est quoi un Bootnode ?**

Un Bootnode est un nœud utilisé pour aider un nouveau nœud à découvrir le réseau.

Il joue le rôle de point de départ.

**Exemple :**

Tu démarres Geth :

```
geth --sepolia
```

Geth peut utiliser des bootnodes configurés pour le réseau Sepolia.

Attention : un bootnode ne stocke pas nécessairement toute la blockchain et ne valide pas nécessairement les blocs. Son rôle principal est de faciliter la découverte des pairs.

## **4. Node ID — Identité d'un nœud Ethereum**

Chaque nœud Ethereum possède une identité cryptographique unique appelée **Node ID**.

Cette identité est basée sur la cryptographie à courbe elliptique `secp256k1`.

### **4.1. Comment est créé un Node ID ?**

Un nœud génère une paire de clés :

- Private Key : clé privée, gardée secrète.
- Public Key : clé publique, utilisée pour identifier le nœud.

Schéma :

**Clé privée**

Secret cryptographique

**Clé publique secp256k1**

Identité publique du nœud

**Node ID**

Identifiant de 64 octets dans Discovery v4

Attention : le Node ID n'est pas l'adresse Ethereum du compte utilisateur.

| Node ID                          | Ethereum Address                     |
| -------------------------------- | ------------------------------------ |
| Identifie un nœud réseau         | Identifie un compte                  |
| Basé sur la clé publique du nœud | Dérivée de la clé publique du compte |
| Utilisé pour le P2P              | Utilisée pour les transactions       |

### **4.2. Qu'est-ce qu'une adresse ENODE ?**

Une adresse `enode://` permet de contacter un nœud Ethereum.

Exemple :

```
enode://PUBLIC_KEY@192.168.1.10:30303
```

Elle contient :

- `PUBLIC_KEY` : identité du nœud.
- `192.168.1.10` : adresse IP.
- `30303` : port TCP.

Le port UDP est également utilisé pour la découverte des pairs.

Une autre représentation plus moderne est l'**ENR (Ethereum Node Record)**. L'ENR contient notamment l'identité du nœud et ses informations de connexion.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://geth.ethereum.org\&sz=32)

go-ethereum+1



## **5. devp2p et RLPx — Communication entre les nœuds**

Maintenant, supposons que Node A a découvert Node B.

Comment peuvent-ils communiquer ?

C'est le rôle de devp2p et RLPx.

### **5.1. C'est quoi devp2p ?**

devp2p est un ensemble de protocoles qui organise les communications entre les nœuds Ethereum.

Il comprend notamment :

- Discovery : trouver les autres nœuds.
- RLPx : établir des sessions sécurisées.
- ETH : échanger les informations de la couche d'exécution.
- SNAP : échanger des données d'état pour la synchronisation.

### **5.2. C'est quoi RLPx ?**

RLPx est le protocole de transport sécurisé utilisé par les nœuds de la couche d'exécution.

Il assure principalement :

1. L'authentification des pairs.
2. L'établissement d'une session cryptographique.
3. Le chiffrement des communications.
4. Le transport des messages entre les nœuds.

[Swarm — Transport and Services - Fair Data Society](https://images.openai.com/static-rsc-4/tvgvT3kYU8fux2m0ZYMZ5MRDvtQFLQyMnzn2CUgJQNnLK-psrOJAG_f9gpk1LagwyNp7-Wi0FrbrJwewm3GD3_gcodkAs3tUnvVHyJn3PYEg-rruDlt6fqelq-6lAJciuAKw2lqVMoNLZpaAyE6NTNQsqyNnVl2cm3xCqThJGgg?purpose=inline)

[fairdatasociety.org](https://fairdatasociety.org/blog/swarm-transport-and-services/?utm_source=chatgpt.com)

### **5.3. Exemple d'établissement d'une connexion**

Imaginons deux nœuds :

- Node A : Geth sur ton ordinateur.
- Node B : un autre Geth sur Internet.

Le processus simplifié :

1. **Découverte**

   Node A découvre l'adresse de Node B.
2. **Connexion TCP**

   Node A ouvre une connexion TCP vers Node B.
3. **Handshake cryptographique RLPx**

   Les deux nœuds authentifient leur identité et établissent les clés de session.
4. **Hello**

   Les deux nœuds échangent leurs informations et les protocoles qu'ils supportent.
5. **Session active**

   Ils peuvent maintenant échanger des messages selon les protocoles négociés.

[image](https://www.google.com/s2/favicons?domain=https://ethereum.org\&sz=32)

ethereum.org+1

### **5.4. Pourquoi RLPx utilise RLP ?**

RLP signifie *Recursive Length Prefix*.

C'est un mécanisme d'encodage des données utilisé dans Ethereum.

Exemple conceptuel :

```
["Hello", "Ethereum", 30303]
```

RLP transforme les données en représentation binaire afin de les transmettre efficacement.

Il faut distinguer :

- RLP : encodage des données.
- RLPx : protocole de transport sécurisé qui utilise notamment cet encodage.

## **6. Transaction Propagation et Gossip**

C'est l'une des parties les plus importantes du réseau P2P.

**Question : lorsqu'un utilisateur envoie une transaction Ethereum, comment les autres nœuds la reçoivent-ils ?**

Imaginons :

Tu utilises MetaMask pour envoyer 1 ETH.

### **6.1. Le parcours d'une transaction**

[Comprehensive Guide to Blockchain Mempools: How does it work?](https://images.openai.com/static-rsc-4/GzkaCFaEVjD3giQu96x-u1SlFFWh6LJtg5ALSO6MIjqvwBsCu_q12G9K8kOYE49QH53x5kyFQlD3rfbnyu-VD_lzMRuoMrrkuUehO6JJeBLkwIXgZGCZSaft04Cn42Z-YmwjdgsC1XuG-nHlGlHY_0B51qKmCdCW3LpTZVt11lI?purpose=inline)

[cyfrin.io](https://www.cyfrin.io/blog/what-is-a-blockchain-mempool-and-how-does-it-work?utm_source=chatgpt.com)

Voici le processus :

1. MetaMask transmet la transaction à un nœud via JSON-RPC.
2. Le nœud vérifie la transaction.
3. Si elle est valide et acceptée, elle entre dans son mempool (pool de transactions en attente).
4. Le nœud annonce ou transmet cette transaction à ses pairs.
5. Les pairs qui ne la possèdent pas peuvent la demander et la récupérer.
6. Ils la vérifient et la propagent à leur tour.

Ce mécanisme permet à la transaction de se diffuser progressivement dans le réseau.

### **6.2. C'est quoi le Gossip Protocol ?**

Gossip signifie « commérage ».

Le principe est simple : chaque nœud partage les nouvelles informations avec certains de ses voisins.

Exemple avec 5 nœuds :

**Node A**

Transaction reçue

**Node B**

**Node C**

**Node D**

**Node E**

Schéma simplifié : chaque nœud relaie l'information à ses pairs.

Résultat : une transaction peut atteindre une grande partie du réseau sans qu'un serveur central soit nécessaire.

**Important :** Gossip ne signifie pas que chaque nœud transmet systématiquement chaque transaction à tous les autres nœuds. Il existe des mécanismes d'annonce, de récupération, de déduplication et de propagation.

[image](https://www.google.com/s2/favicons?domain=https://ethereum.org\&sz=32)

ethereum.org+1

## **7. Attention : Ethereum possède deux réseaux P2P différents**

C'est un point fondamental depuis le passage d'Ethereum au Proof of Stake (The Merge).

Il faut distinguer :

**Execution Layer — Geth**

**devp2p + RLPx**

Découverte, connexions et échanges de transactions

**Consensus Layer — Lighthouse**

**Discovery v5 + libp2p**

Découverte, connexions et propagation des Beacon Blocks et attestations

**Communication interne**

**Engine API**

Communication entre Geth et Lighthouse sur le même ordinateur ou serveur

Voici la distinction :

| Information                         | Réseau utilisé      |
| ----------------------------------- | ------------------- |
| Transactions en attente             | Geth / devp2p       |
| Mempool                             | Geth                |
| Beacon Blocks                       | Lighthouse / libp2p |
| Attestations                        | Lighthouse / libp2p |
| Validation d'un payload d'exécution | Geth via Engine API |

Donc, contrairement à ce que l'on pourrait penser, Geth ne propage pas les Beacon Blocks sur son réseau devp2p. C'est le réseau P2P de consensus qui s'en charge.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://ethereum.org\&sz=32)

ethereum.org



## **8. Travaux pratiques : observer le réseau P2P avec Geth**

Maintenant, passons à la pratique.

Tu peux réaliser ces manipulations avec Geth sur ton Ubuntu.

### **8.1. Démarrer Geth**

Dans un terminal :

```
geth --sepolia
```

Tu peux aussi utiliser ton environnement local si tu as déjà une instance Geth configurée.

### **8.2. Observer les informations du réseau**

Ouvre la console JavaScript de Geth :

```
geth attach http://127.0.0.1:8545
```

Puis exécute :

**Nombre de pairs connectés**

```
net.peerCount
```

**Informations sur le nœud**

```
admin.nodeInfo
```

**Liste des pairs connectés**

```
admin.peers
```

**Informations réseau**

```
net.version
```

**Informations de synchronisation**

```
eth.syncing
```

### **8.3. Comprendre les résultats**

Si tu exécutes :

```
admin.peers
```

Tu peux observer des informations comme :

| Champ     | Signification                  |
| --------- | ------------------------------ |
| id        | Node ID du pair                |
| name      | Client utilisé par le pair     |
| enode     | Identifiant et adresse du pair |
| caps      | Protocoles supportés           |
| network   | Informations réseau            |
| protocols | Protocoles disponibles         |

C'est particulièrement intéressant pour ton projet EVA-Guard : tu peux surveiller le nombre de pairs, leurs identités et leurs connexions.

## **9. Lien avec EVA-Guard : pourquoi le P2P est important pour la cybersécurité ?**

Dans ton projet EVA-Guard, tu surveilles des nœuds Ethereum pour détecter des attaques réseau.

Le fonctionnement P2P est directement lié à trois types de menaces.

[What is an Eclipse Attack? | The Radix Blog | Radix DLT](https://images.openai.com/static-rsc-4/8KzmKUWs0Qd99L8zZlzjMiEbf_F0gL4X514u7k_EhgTAMn1uhK4ZQjBh3BP-joou6U38VcdVFP5mC1i8ZUtS5czhzvjrBPNB1TELlIl22hPZJqshsr5NPRd0YixC55FKBlCQgSPRyJgwoVa2JTUdR67l2HTkHaiyLBQWDYJHCjY?purpose=inline)

**1. Eclipse Attack**

Un attaquant contrôle ou monopolise les connexions d'un nœud pour l'isoler du reste du réseau.

Indicateurs possibles : diversité des pairs, changements de connexions, nombre de pairs.

[The Benefits and Vulnerabilities of Blockchain Security - CENGN](https://images.openai.com/static-rsc-4/kweIq2srzdmF-gM31CRyVdew3otN0Pr-RCGtW_MHNITu7xnnMSAcSfUkipOxW4oTpiNQgcElevKQP2gPY9-AARmvNt6nKDVSfvWBO2Pt27oBaBV6nOaKJKK097ZXL_E-I6lVQVTYPJyDZFhkRcwXSw_VtRuY1tpbuOxbmeHvE-s?purpose=inline)

**2. Sybil Attack**

Un attaquant crée de nombreuses identités de nœuds pour influencer les connexions d'une victime.

Indicateurs possibles : diversité des Node ID, distribution des pairs et comportement des connexions.

[Understanding the Modern-day DoS Attacks Landscape](https://images.openai.com/static-rsc-4/nmrVeNFPlUHB08bXERJNN86fhxkDGRdlAaxuPXtBHQgSy0Zha2oheqp4CqPCo8FUk5Ll-HNieUv_XYG5SDy0WEWxqsmk3aX4xQIqUKo7SF3ealW-S4optc6hiOXjyxMPrbwuh6s1Ze0cwmnYjxG-41l_3vrpcc02sd4zGMdoMck?purpose=inline)

**3. P2P Flooding**

Un attaquant surcharge un nœud avec un grand nombre de connexions ou de messages.

Indicateurs possibles : nombre de connexions TCP, CPU, trafic réseau et latence RPC.

Ces informations peuvent alimenter ton moteur de monitoring Rust et ton pipeline ML.

## **10. Résumé de la semaine 3**

| Concept        | Ce qu'il faut retenir                             |
| -------------- | ------------------------------------------------- |
| P2P            | Communication directe entre les nœuds             |
| Peer Discovery | Trouver les autres nœuds                          |
| Bootnode       | Point de départ pour découvrir des pairs          |
| Node ID        | Identité cryptographique du nœud                  |
| ENODE          | Adresse de connexion d'un nœud                    |
| ENR            | Enregistrement contenant les informations du nœud |
| devp2p         | Protocoles P2P de la couche d'exécution           |
| RLPx           | Transport sécurisé entre les pairs                |
| Gossip         | Propagation des informations                      |
| Mempool        | Transactions en attente d'inclusion               |

Documentation officielle pour approfondir :

- [Ethereum — Couche réseau (français)](https://ethereum.org/fr/developers/docs/networking-layer/?utm_source=chatgpt.com).
- [Geth — DevP2P](https://geth.ethereum.org/docs/tools/devp2p?utm_source=chatgpt.com).
- [Spécifications DevP2P sur GitHub](https://github.com/ethereum/devp2p?utm_source=chatgpt.com).

## **11. Vérification de tes connaissances**

Avant de passer à la semaine 4, essaie de répondre à ces questions.


Un bootnode (nœud d'amorçage) est un nœud Ethereum dédié dont l'unique rôle est d'aider les nouveaux nœuds à découvrir et rejoindre le réseau.Lorsqu'un nœud démarre pour la première fois, il ne connaît personne. Il contacte d'abord le bootnode via son adresse enode:// pour obtenir la liste des autres nœuds actifs autour de lui, puis établit des connexions directes avec eux.Pourquoi utiliser un bootnode ?Dans un réseau privé : Il sert de point d'entrée central. Au lieu de devoir connecter manuellement chaque nouveau nœud à tous les autres avec admin.addPeer(), il suffit de donner l'adresse du bootnode à chaque nœud au démarrage.Lightweight : Un bootnode ne télécharge pas la blockchain et ne valide pas de transactions ; il gère uniquement la table de routage réseau (Kademlia DHT).