# **C'est quoi une attaque 51 % dans une Blockchain ?**

Une **attaque 51 % (51% Attack)** est une attaque dans laquelle un attaquant contrôle plus de 50 % de la puissance de calcul (Proof of Work) ou, dans un système Proof of Stake, une part suffisamment importante du pouvoir de validation pour influencer le consensus.

L'objectif est de manipuler l'ordre des transactions ou de compromettre le fonctionnement normal de la blockchain.

Mais attention : dans Ethereum Proof of Stake, il faut distinguer le contrôle de 51 % du contrôle des 2/3 du stake.

## **1. Exemple simple**

Imaginons une blockchain avec 100 mineurs :

- Attaquant A contrôle 51 mineurs.
- Les autres participants contrôlent 49 mineurs.

[51% Attacks Explained: How Blockchains Get Rewritten](https://images.openai.com/static-rsc-4/QITFL1yCrfWPAJCQtAF7LIQ7uhZ1euwkIiXS2ol4KJzb2lxxNMAwAwGcy_ryKID9dV6EQofxj_s87ULgdFnfen_RG6Ypu5OPfzGdp4DmGYp-EKWJugXRqN7dJOX37EIHOpvVfaFZ5WJ1-v9L78sLwDbOgGkWSkA1V4OgvuR0MCo?purpose=inline)

[weex.com](https://www.weex.com/learn/articles/51-attacks-explained-how-blockchains-get-rewritten-16561?utm_source=chatgpt.com)

L'attaquant possède la majorité de la puissance de calcul.

Il peut notamment :

1. Créer une branche alternative de la blockchain.
2. Y inclure ses propres transactions.
3. Continuer à miner sur cette branche.
4. Essayer de faire accepter cette branche comme la chaîne ayant le plus de travail cumulé.

## **2. Exemple concret : Double Spending**

C'est l'un des risques les plus connus.

Imaginons :

Tu possèdes 10 ETH (exemple conceptuel).

[51% Attack: What Are the Risks for Bitcoin?](https://images.openai.com/static-rsc-4/19sZUQkWyohJi3WM0E8x-si_bFaaLPtKoTSbOXPK5V76pJeQtJn_foKmkHJ7QZ6mO1bMCgisI2A8NqjcRgc04zw5_5dQA7o0fjnV1EwSe0VKObkK9b7AfUBLtZFGYrZpmwsSxxIb2rn9ERV5r_TjzqsXDKdEfQGnb3xmZQg_i_4?purpose=inline)

[bitstack-app.com](https://www.bitstack-app.com/en/learn-bitcoin/bitcoin-51-percent-attack-risks?utm_source=chatgpt.com)

Voici le scénario :

**Étape 1 : Transaction normale**

Tu envoies 10 ETH à Alice.

**Étape 2 : Transaction alternative**

En secret, tu construis une autre branche dans laquelle tu envoies ces mêmes 10 ETH à Bob.

**Étape 3 : Attaque**

Si tu contrôles suffisamment de puissance de calcul, tu peux essayer de faire accepter ta branche alternative.

**Étape 4 : Résultat**

La transaction envoyée à Alice peut être annulée dans l'historique canonique, tandis que celle envoyée à Bob est conservée.

C'est le principe du Double Spending.

## **3. Et dans Ethereum Proof of Stake ?**

C'est particulièrement important pour tes études sur Ethereum.

Ethereum n'utilise plus le minage. Il utilise des validateurs qui mettent des ETH en staking.

Il faut distinguer trois seuils :

**Plus de 1/3 du stake**

Risque de finalité

Un groupe de validateurs peut empêcher la finalité en refusant de participer aux votes nécessaires.

**Plus de 1/2 du stake**

Influence importante

Peut fortement influencer le choix de la tête de chaîne avec LMD-GHOST et, sous certaines conditions, réorganiser des blocs non finalisés.

**Au moins 2/3 du stake**

Supermajorité

Peut justifier et finaliser des checkpoints. Un attaquant malveillant disposant de cette majorité pourrait compromettre gravement la sécurité du consensus.

**Important :** ces seuils décrivent des capacités théoriques dans le protocole. Posséder 51 % du stake ne permet pas automatiquement de voler les ETH des utilisateurs, de modifier librement les contrats intelligents ou de falsifier les signatures des transactions.

## **4. Différence entre 51 % Attack et Eclipse Attack**

Ces deux attaques sont intéressantes pour EVA-Guard.

[What Is a 51% Attack in Blockchain?](https://images.openai.com/static-rsc-4/vEYUuuACjPY6Ofc3w8nv50IISvFqU7GRyO5iqYnLJcQjpz0c7d-MLSVkB39aALm4NBl4sdq3cT2ALIT-XvlTF2Jd6FxMHR3kUf-4_9sr7AFHeK9UwwbljC3qZ_LIPmrTlcxM4j4zZG3sfIeAu6yxX4RdAoY8ccGLuf1_xCoBGdI?purpose=inline)

**51 % Attack**

L'attaquant cherche à contrôler une majorité du pouvoir de consensus pour influencer l'historique de la blockchain.

[What is an Eclipse Attack? | The Radix Blog | Radix DLT](https://images.openai.com/static-rsc-4/8KzmKUWs0Qd99L8zZlzjMiEbf_F0gL4X514u7k_EhgTAMn1uhK4ZQjBh3BP-joou6U38VcdVFP5mC1i8ZUtS5czhzvjrBPNB1TELlIl22hPZJqshsr5NPRd0YixC55FKBlCQgSPRyJgwoVa2JTUdR67l2HTkHaiyLBQWDYJHCjY?purpose=inline)

**Eclipse Attack**

L'attaquant monopolise les connexions P2P d'un nœud pour l'isoler du reste du réseau et manipuler les informations qu'il reçoit.

| Critère   | 51 % Attack                      | Eclipse Attack              |
| --------- | -------------------------------- | --------------------------- |
| Cible     | Consensus global                 | Nœud individuel             |
| Moyen     | Majorité du pouvoir de consensus | Contrôle des connexions P2P |
| Objectif  | Réorganisation de la chaîne      | Isoler et tromper un nœud   |
| EVA-Guard | Analyse consensus                | Analyse P2P                 |

## **5. Comment détecter ces attaques dans EVA-Guard ?**

Quelques indicateurs intéressants :

- Diminution de la diversité des pairs.
- Augmentation des changements de tête de chaîne (*reorgs*).
- Anomalies dans les attestations.
- Retard de finalité.
- Participation anormale des validateurs.
- Divergence entre les vues de plusieurs nœuds.

Ces indicateurs ne prouvent pas à eux seuls une attaque à 51 %, mais peuvent contribuer à détecter des comportements suspects.

## **6. Vérifie ta compréhension**

L'**attaque des 51 %** (ou attaque majoritaire) est un scénario où une entité ou un groupe contrôle la majorité de la puissance de validation d'une blockchain.

Sur **Ethereum (en Proof of Stake)**, le fonctionnement, les conséquences et la faisabilité de cette attaque sont très différents de ceux de Bitcoin (en Proof of Work).

---

### 1. Comment fonctionne l'attaque ? (Le "Quoi" et le "Comment")

Dans le Proof of Stake d'Ethereum, on ne parle pas de 51 % de puissance de calcul (hashrate), mais de **51 % (et même 66,7 %)** de la valeur totale des **ETH stakés** (immobilisés).

Si un attaquant parvient à contrôler **51 % des validateurs** :

* **Contrôle de la règle de choix de fourche (Fork-choice) :** Il peut orienter la chaîne canonique à son avantage en votant majoritairement pour sa propre version de l'histoire.
* **Censure de transactions :** Il peut ignorer systématiquement les transactions provenant de certaines adresses ou de certains protocoles (comme des protocoles DeFi) en refusant de les inclure dans les blocs qu'il propose et en ignorant les blocs des validateurs honnêtes qui les incluent.
* **Réorganisation à court terme (Short-range reorg) :** Il peut annuler et remplacer les tout derniers blocs qui n'ont pas encore atteint la *finalité* (moins de 2 epochs, soit moins de 12,8 minutes).

*(Note : Pour modifier des blocs déjà **finalisés** ou valider de fausses transactions, 51 % ne suffisent pas sur Ethereum : il faut contrôler au moins **66,7 % (2/3)** de l'ETH staké).*

---

### 2. Quelles sont les conséquences ?

* **Pour le réseau et les utilisateurs :**
* **Double dépense (Double-spending) :** L'attaquant peut payer un bien ou un service, recevoir le bien, puis réorganiser les derniers blocs pour effacer sa transaction et récupérer ses ETH.
* **Perte de confiance et chute du cours :** La valeur de l'ETH s'effondrerait immédiatement, ruinant la valeur des actifs détenus par l'attaquant lui-même.


* **Pour l'attaquant (La riposte intégrée d'Ethereum) :**
* **Le Slashing massif :** S'il signe deux blocs contradictoires pour réécrire l'historique, le protocole détecte la fraude cryptographique et brûle (détruit) automatiquement ses fonds stakés.
* **Le "Social Slashing" (Hard Fork d'urgence) :** Si l'attaquant censure le réseau à 51 % sans commettre de faute technique "slashable", la communauté et les développeurs peuvent déclencher une mise à jour d'urgence (soft/hard fork) pour **exclure et détruire manuellement** les fonds des validateurs malveillants. L'attaquant perd alors la totalité de son investissement.



---

### 3. Est-ce que c'est possible aujourd'hui ?

Techniquement oui, mais en pratique cela est considéré comme **quasi impossible** pour trois raisons majeures :

1. **Un coût financier astronomique :** Avec plus de 34 millions d'ETH stakés sur le réseau (représentant plusieurs dizaines de milliards de dollars), acheter la moitié de l'offre disponible ferait exploser le prix de l'ETH bien avant d'atteindre les 51 %.
2. **La file d'attente d'activation (Churn Limit) :** Ethereum limite strictement le nombre de nouveaux validateurs pouvant rejoindre le réseau chaque jour. Même avec un budget illimité, il faudrait **plusieurs mois (voire plus d'un an)** à un attaquant pour activer suffisamment de validateurs, laissant largement le temps au réseau de détecter la manœuvre.
3. **L'autodestruction économique :** Contrairement au Proof of Work (où un mineur garde ses machines physiques même après une attaque), un attaquant Proof of Stake voit son capital directement détruit par le protocole s'il attaque le réseau. Il perdrait des dizaines de milliards de dollars pour détruire un réseau dont il est le principal actionnaire.

-----------------
La différence fondamentale entre **Bitcoin (Proof of Work)** et **Ethereum (Proof of Stake)** face à une attaque des 51 % réside dans la nature de la ressource attaquée (**matériel physique externe** vs **capital interne au protocole**) et dans la capacité du réseau à **punir et expulser l'attaquant**.

| Critère | Bitcoin (Proof of Work) | Ethereum (Proof of Stake) |
| --- | --- | --- |
| **Ressource requise** | **51 % de la puissance de calcul** (Hashrate : puces ASIC + électricité + centres de données). | **51 % des ETH stakés** (ou **66,7 %** pour briser la finalité). |
| **Coût d'acquisition** | **CapEx + OpEx :** Achat de millions de machines ASIC (plusieurs milliards de dollars) + facture électrique continue (plusieurs millions de dollars par jour). | **Capital pur :** Achat de plus de 16 à 17 millions d'ETH sur le marché (des dizaines de milliards de dollars), faisant exploser le cours lors de l'achat. |
| **Délai de mise en œuvre** | Limité par la fabrication physique des puces ASIC et le raccordement au réseau électrique (plusieurs mois à années). | Limité par la file d'attente du protocole (*Churn limit*), qui bride le nombre de nouveaux validateurs activés par jour. |
| **Sort du capital de l'attaquant après l'attaque** | **L'attaquant conserve ses machines.** Le protocole Bitcoin ne peut pas détruire le matériel physique à distance. | **Destruction totale du capital.** Le protocole brûle les ETH stakés (*slashing*), ruinant financièrement l'attaquant. |
| **Mécanisme de récupération du réseau** | **Difficile / Répétitif :** L'attaquant peut relancer l'attaque indéfiniment tant qu'il paie l'électricité. Le réseau doit attendre qu'il abandonne ou changer d'algorithme de minage (Hard Fork extrême). | **Définitif (En une seule fois) :** Le réseau détruit les fonds de l'attaquant automatiquement ou via un fork social, puis repart sainement sans lui. |

---

### 1. La différence de coût : Énergie externe vs Capital interne

* **Sur Bitcoin (Coût physique et opérationnel) :**
L'attaquant doit rassembler une puissance de calcul supérieure à celle de tous les mineurs honnêtes réunis (avec un hashrate mondial dépassant les 900 EH/s, cela représente des millions d'ASIC et l'équivalent de la consommation électrique d'un petit pays). Même si l'attaquant possède ce matériel, il doit payer des millions de dollars d'électricité chaque jour pour maintenir l'attaque en vie.
* **Sur Ethereum (Coût financier auto-destructeur) :**
L'attaquant n'a pas besoin de centrales électriques, mais il doit acheter la majorité de l'ETH staké. La loi de l'offre et de la demande rend cet achat quasi impossible à dissimuler : acheter des millions d'ETH ferait grimper le prix de façon exponentielle avant même qu'il n'atteigne les 51 %. Surtout, l'attaquant devient ainsi le **principal actionnaire** du réseau qu'il cherche à saboter.

---

### 2. La différence de récupération : L'impuissance matérielle vs Le *Slashing*

C'est ici que se joue l'avantage structurel majeur du Proof of Stake en matière de résilience :

* **Pourquoi la récupération est complexe sur Bitcoin :**
Le protocole Bitcoin est aveugle au monde physique. Si un acteur malveillant (par exemple un État) s'empare de 51 % des fermes de minage, il peut réorganiser la chaîne ou censurer les transactions en boucle. Même si la communauté fait une mise à jour logicielle, l'attaquant possède toujours ses puces ASIC et peut continuer à attaquer. La seule défense ultime de Bitcoin consisterait à **changer d'algorithme de hachage** (abandonner SHA-256) via un Hard Fork, ce qui rendrait obsolètes *toutes* les machines du monde — y compris celles des mineurs honnêtes.
* **Pourquoi la récupération est radicale sur Ethereum :**
Dans Ethereum, le capital de sécurité (les 32 ETH par validateur) est enfermé **à l'intérieur même du protocole**.
1. **Punition automatique (*Slashing* + *Correlation Penalty*) :** Si l'attaquant utilise ses validateurs pour réécrire l'historique (double vote ou double proposition de bloc), le code d'Ethereum détecte la preuve cryptographique de triche et **détruit automatiquement** l'intégralité de ses milliards de dollars d'ETH stakés. L'attaquant est éjecté du réseau et ne peut pas réattaquer sans racheter à nouveau 51 % de l'offre.
2. **Riposte communautaire (*Social Slashing*) :** Si l'attaquant utilise ses 51 % uniquement pour censurer des transactions (sans commettre d'erreur technique détectable par le code), la communauté et les développeurs peuvent se coordonner pour lancer une version minoritaire honnête de la blockchain (*minority fork*) dans laquelle les adresses de l'attaquant sont purement et simplement supprimées. L'attaquant se retrouve alors seul sur une chaîne abandonnée dont les jetons valent zéro.



> **En résumé :** Attaquer Bitcoin revient à **louer ou acheter une armée** (si vous perdez une bataille, vous avez toujours vos soldats et vos armes). Attaquer Ethereum revient à **parier toute sa fortune sur un seul coup de dés** : si le réseau rejette votre attaque, votre argent est instantanément réduit en cendres.