Ce module de la Semaine 4 couvre le fonctionnement du mécanisme de consensus d'Ethereum (depuis la mise à jour *The Merge*). Voici une explication claire et structurée de chacun des quatre concepts clés et de la manière dont ils s'articulent entre eux.

---

### 1. Proof of Stake (Preuve d'Enjeu - PoS)

Le **Proof of Stake** est le mécanisme qui permet au réseau Ethereum de sécuriser la blockchain et de se mettre d'accord sur l'état des transactions sans recourir au minage énergivore (Proof of Work).

* **Le principe économique :** Pour participer à la validation des blocs, un participant doit immobiliser (**staker**) au minimum **32 ETH** dans un contrat intelligent de dépôt.
* **La sécurité par la dissuasion :** L'argent immobilisé sert de garantie financière :
* *Comportement honnête :* Le participant reçoit des récompenses en ETH.
* *Comportement malveillant ou négligent :* Si un nœud tente de tricher (ex. valider deux blocs contradictoires) ou reste hors ligne, une partie ou la totalité de ses 32 ETH est détruite automatiquement par le protocole (c'est ce qu'on appelle le **slashing**).



---

### 2. Validators, Proposers et Committees

Dans le Proof of Stake d'Ethereum, les participants actifs sont répartis selon des rôles précis à chaque instant :

* **Validator (Validateur) :** C'est l'entité virtuelle créée pour chaque dépôt de 32 ETH. Un seul ordinateur (nœud) peut héberger plusieurs validateurs si l'opérateur a déposé plusieurs fois 32 ETH.
* **Proposer (Proposeur) :** À chaque tour de jeu, l'algorithme choisit **un seul validateur au hasard** (pondéré par son enjeu) pour créer et proposer le nouveau bloc contenant les transactions.
* **Committee (Comité) :** Pour éviter qu'un proposeur ne crée un bloc invalide, le réseau divise l'ensemble des validateurs actifs en groupes aléatoires appelés *comités*. Un comité est chargé de vérifier le bloc du proposeur et de voter pour confirmer sa validité.

---

### 3. Slots et Epochs (Le découpage du temps)

Contrairement au Proof of Work où le temps entre deux blocs varie selon la chance, le Proof of Stake d'Ethereum utilise une horloge strictement cadencée :

| Unité de temps | Durée | Rôle dans le consensus |
| --- | --- | --- |
| **Slot** | **12 secondes** | C'est l'opportunité pour **un proposer** de publier un bloc et pour **un committee** de voter dessus. Si le proposeur est hors ligne, le slot reste vide (aucun bloc n'est créé). |
| **Epoch** | **6,4 minutes** *(32 slots)* | C'est un cycle complet. Durant une epoch, chaque validateur actif du réseau est assigné à un comité exactement une fois pour voter. |

---

### 4. Attestations et Finality (Finalité)

Comment le réseau passe-t-il d'un simple vote à une transaction gravée dans le marbre ?

* **Attestation :** C'est le **vote** émis par un validateur au sein d'un comité. Lorsqu'un validateur reçoit un bloc dans son slot, il vérifie que les transactions sont légitimes et diffuse une attestation signée cryptographiquement qui dit : *"Ce bloc est valide et fait partie de la chaîne canonique"*.
* **Finality (Finalité) :** C'est le moment où un bloc devient **irréversible** (il ne peut plus être modifié ni annulé, sauf à détruire au moins un tiers de tout l'ETH staké sur le réseau).
* **Comment ça marche (Casper FFG) :** À la fin de chaque epoch (toutes les 6,4 minutes), le réseau fait les comptes. Si un bloc recueille les attestations d'au moins **2/3 (66,7 %) de la valeur totale stakée**, il est **justifié** (*justified*).
* Lorsqu'une deuxième epoch consécutive atteint également ce seuil des 2/3, le bloc précédent devient **finalisé** (*finalized*). En pratique, une transaction atteint donc sa finalité économique absolue en **2 epochs (environ 12,8 minutes)**.



---

### Résumé du cycle complet

1. Le temps avance par **Slots** de 12 secondes.
2. À chaque slot, un **Validator** est tiré au sort comme **Proposer** pour créer un bloc.
3. Un **Committee** vérifie ce bloc et publie des **Attestations** (votes).
4. Au bout de 32 slots (1 **Epoch**), si **2/3** des validateurs ont attesté deux fois de suite, les blocs atteignent la **Finality** et sont définitivement verrouillés.

## Semaine 4 — Consensus Ethereum

### 1. Proof of Stake (PoS)

Ethereum utilise une preuve d’enjeu : les validateurs déposent **32 ETH** et sont sélectionnés pour produire/vérifier des blocs proportionnellement à leur stake effectif. Objectifs :

- sécurité économique : un attaquant doit contrôler une grande part du stake ;
- incitations : récompenses si comportement honnête, pénalités/slashing si faute ;
- finalité : les blocs peuvent devenir définitifs, pas seulement “probablement valides”.

Le consensus combine :
- **LMD GHOST** pour le choix de la tête de chaîne ;
- **Casper FFG** pour la justification/finalisation des checkpoints.

---

### 2. Validators, proposers et committees

- **Validator** : entité virtuelle avec 32 ETH déposés, clé de validation et clé de retrait. Il doit être actif pour participer.
- **Proposer** : un validateur est tiré au sort par slot pour proposer un bloc. La sélection est pondérée par le solde effectif.
- **Committee** : groupe de validateurs assignés à un slot pour attester. Chaque validateur actif est affecté à une committee au moins une fois par epoch.
- Les attestations sont agrégées avant d’être incluses dans un bloc par le proposer.
- Un validateur peut être proposer ou attester ; ses duties dépendent du slot/epoch.

À retenir : le proposer construit le bloc, les committees votent sur l’état de la chaîne.

---

### 3. Slots et Epochs

- **Slot** : unité de temps de **12 secondes**. Un slot peut contenir au plus un bloc proposé.
- **Epoch** : **32 slots**, soit **6,4 minutes**.
- Les committees sont organisées par epoch et par slot.
- Les checkpoints de finalité sont aux frontières d’epoch.

Exemple :
- slot 0, 1, 2, …, 31 → epoch 0 ;
- slot 32 → début epoch 1.

---

### 4. Attestations et finality

Une **attestation** est un vote d’un validateur contenant notamment :
- le checkpoint source ;
- le checkpoint cible ;
- la tête de chaîne choisie ;
- des données de committee/agrégation.

### Finalité Casper FFG

- Un **checkpoint** est une frontière d’epoch.
- Un checkpoint est **justifié** si au moins **2/3 du stake actif total** vote pour lui comme cible avec un source justifié.
- Si deux checkpoints consécutifs sont justifiés, le premier devient **finalisé**.
- En fonctionnement normal, la finalité arrive après **2 epochs**, soit environ **12,8 minutes**.

### Slashing

Un validateur peut être slashé notamment pour :
- double vote ;
- vote surround ;
- comportements contradictoires.

Les attestations manquées entraînent des pénalités plus faibles ; le slashing concerne les fautes graves.

---

### À retenir

- PoS = sécurité par stake + incitations/pénalités.
- 32 ETH par validateur.
- Slot = 12 s ; epoch = 32 slots = 6,4 min.
- Proposer = propose un bloc ; committees = attestent.
- Finalité = justification de checkpoints successifs par 2/3 du stake.
- Finalité normale en ~2 epochs (~12,8 min).

---------------
# **Semaine 4 — Comprendre le Consensus Ethereum (Proof of Stake)**

Cette semaine, nous allons étudier le mécanisme qui permet à Ethereum de se mettre d'accord sur les blocs à ajouter à la blockchain, sans utiliser le minage traditionnel.

L'objectif est de comprendre comment Ethereum :

- Sélectionne les validateurs qui proposent les blocs.
- Organise les validateurs en committees.
- Découpe le temps en Slots et Epochs.
- Vérifie les blocs grâce aux attestations.
- Garantit la finalité des blocs (*Finality*).

C'est une partie essentielle pour comprendre **Lighthouse, Geth et ton projet EVA-Guard**.

# **1. Proof of Stake (PoS)**

## **1.1. Pourquoi Ethereum utilise Proof of Stake ?**

Avant septembre 2022, Ethereum utilisait Proof of Work (PoW).

Dans PoW :

- Les mineurs utilisent leur puissance de calcul.
- Ils essaient de résoudre un problème cryptographique.
- Le premier qui trouve une solution valide propose un bloc.
- Les autres nœuds vérifient le résultat.

Ce mécanisme consommait beaucoup d'électricité.

Depuis The Merge, Ethereum utilise Proof of Stake (PoS).

Dans PoS :

- Les participants déposent des ETH pour devenir validateurs.
- Le protocole sélectionne des validateurs pour proposer des blocs.
- D'autres validateurs vérifient les blocs et votent.
- Le réseau atteint progressivement un consensus.

**Proof of Work**

[Proof-of-Work (PoW) - Cryptocurrencies | 아이큐 위키](https://images.openai.com/static-rsc-4/5BH9GLWKwJ8mTG9s2-8j5cTYqB8GTMxRUoNxgYHZJrOxBLG8CIPbSUEnT5hShq9qaujE3nIrDqJUcW2TRbOjmxKyfvWnuXvRVLcwM9qZMcmIlImFgwXCH9ylL_APhwBpgHxigE_wjzW6mog5T467h1zSw1mvcj3BDEbyISQCpMY?purpose=inline)

La puissance de calcul détermine la compétition pour proposer les blocs.

**Proof of Stake**

[Proof of Stake vs Proof of Work](https://images.openai.com/static-rsc-4/XobhNuRzNCQo-xRuAfCIOFNsCpFNRX7qonUidonGUCtyjC6Zi_-lUQ0fNka2M4pmr9cGGZppKbR0mJniM6y8j1iH-YjALuaXSbhHZAglnHfpfBSJPoOR33WI1f6wcx6dqxgAxYr_JqErmaaf8PwSbCg72opaO5D755ssk8wpNOg?purpose=inline)

Les validateurs mettent des ETH en jeu et participent au consensus.

## **1.2. Comment devenir validateur Ethereum ?**

Pour devenir validateur sur Ethereum Mainnet, il faut déposer **32 ETH** dans le contrat de dépôt des validateurs.

Le validateur possède :

- Une clé de signature : utilisée pour signer les messages du consensus.
- Une clé de retrait : utilisée pour contrôler les retraits des fonds.
- Un dépôt de 32 ETH pour un validateur standard.

[What is Staking? | Consensys](https://images.openai.com/static-rsc-4/hrDKRROHJhmSbpSy7L3bLt6IctPAIfCt7hH7296q0NEXpmKP69CBCdMfXZLdeBL_lz5KgDx4USNwj3uEBtI_Xoneo_EvogxOqk3M4sP8i3JFmsGK-PGUn5Np7nfrCQO09QiUSpdWKhlQFNjgD0iwdtLqemcz3AKsjnQhqLqdVLY?purpose=inline)

[consensys.io](https://consensys.io/blog/what-is-staking?utm_source=chatgpt.com)

Le validateur doit ensuite exécuter un client de consensus comme Lighthouse.

Il peut aussi utiliser un client d'exécution comme Geth, car les deux couches travaillent ensemble.

**Attention :** déposer 32 ETH ne signifie pas que le validateur peut proposer des blocs à volonté. Le protocole détermine les responsabilités de chaque validateur.

## **1.3. Les récompenses et les pénalités**

Le Proof of Stake utilise des incitations économiques.

| Comportement                        | Conséquence                       |
| ----------------------------------- | --------------------------------- |
| Proposer correctement un bloc       | Récompense possible               |
| Envoyer des attestations correctes  | Récompense possible               |
| Être hors ligne                     | Perte de récompenses et pénalités |
| Signer des messages contradictoires | Risque de Slashing                |

Le **Slashing** est une pénalité sévère appliquée à certains comportements qui violent les règles de sécurité du consensus, notamment la double proposition ou certaines attestations contradictoires.

# **2. Validators, Proposers et Committees**

Pour comprendre le consensus, il faut distinguer trois notions.

## **2.1. Validator : le participant au consensus**

Un Validator est un participant enregistré dans le système Proof of Stake.

Il peut avoir plusieurs responsabilités selon le moment :

- Proposer un bloc.
- Participer à un comité.
- Émettre une attestation.
- Participer aux mécanismes de finalité.

Un validateur ne fait donc pas uniquement de la création de blocs.

## **2.2. Proposer : celui qui propose un bloc**

À chaque Slot, Ethereum sélectionne un validateur pour devenir le *Block Proposer*.

Son travail consiste à construire et proposer un bloc Beacon contenant notamment :

- Les informations du consensus.
- Les attestations disponibles.
- Un Execution Payload fourni par un client d'exécution comme Geth.

Voici le fonctionnement :

[Ethereum 2.0: The Beacon Chain. By Sumi Maria Abraham, Research &… | by Kerala Blockchain Academy | KBA Ethereum Stories | Medium](https://images.openai.com/static-rsc-4/KXLKTyOyaOjlDWWk1KpzI0oGaiivFjZYUeyVOomA6QtZYKUM3ljvPhuIdgAGzrFJ4Q64u7bDIR7OBomb2UC7UdYcLarCFjpMxh_l0m2_YbDdy3wiINJP5jSchXjz0iRxa8oWaENGrxz1E8rCPsDDbVRfmvXCcL0jANNveY9Y7rE?purpose=inline)

[medium.com](https://medium.com/ethereum-stories/ethereum-2-0-the-beacon-chain-d669fa65e50d?utm_source=chatgpt.com)

Exemple :

Imaginons cinq validateurs :

| Validateur | Responsabilité               |
| ---------- | ---------------------------- |
| V1         | Proposer le bloc du Slot 100 |
| V2         | Participer aux attestations  |
| V3         | Participer aux attestations  |
| V4         | Participer aux attestations  |
| V5         | Participer aux attestations  |

Au Slot suivant, un autre validateur sera sélectionné comme proposer.

Le choix est déterminé de manière pseudo-aléatoire par le protocole.

## **2.3. Committee : groupe de validateurs**

Un Committee est un groupe de validateurs chargé de participer aux attestations pour un Slot donné.

Pourquoi créer des groupes ?

Ethereum possède énormément de validateurs. Il serait inefficace que chaque validateur transmette individuellement toutes ses informations à tous les autres.

Les committees permettent d'organiser les votes.

[Attesting Blocks and Committees - Blockchain Academy](https://images.openai.com/static-rsc-4/0RmeuWByJ17bkXgKlm5mkVauFIkuo-sSnjwHLp5ekwspPBlcjdcfTqzutQf8XUFvCCo6tF0kInkOJqLL8Wm_voidiomQZjfGFsb5uw4a4rMT3-Qc-_hqItvkMzRurzbcURbxVRt5vZWNq-qivCHloZMpxEIraWZTRLNCOYMzQ1E?purpose=inline)

[blockchain-academy.hs-mittweida.de](https://blockchain-academy.hs-mittweida.de/courses/ethereum-2-0/lessons/the-consensus-mechanism-in-ethereum-2-0/topic/attesting-blocks-and-committees/?utm_source=chatgpt.com)

Un point important : les committees sont principalement des groupes de vote et d'attestation, pas des groupes indépendants qui créent chacun leur propre blockchain.

# **3. Slots et Epochs — Comment le temps est organisé ?**

C'est une notion fondamentale du consensus Ethereum.

Contrairement à Bitcoin, où le temps de création des blocs dépend du minage, Ethereum PoS utilise un calendrier précis.

Il existe deux unités :

- Slot
- Epoch

## **3.1. C'est quoi un Slot ?**

Un Slot est une fenêtre de temps pendant laquelle un validateur sélectionné a l'occasion de proposer un bloc.

Sur Ethereum :

DURÉE D'UN SLOT

# **12 secondes**

Une opportunité de proposer un Beacon Block.

**Exemple**

**Slot 100**

12 s

**Slot 101**

12 s

**Slot 102**

12 s

À chaque Slot :

1. Ethereum détermine le validateur qui doit proposer le bloc.
2. Ce validateur construit un Beacon Block.
3. Les autres nœuds reçoivent le bloc.
4. Les validateurs concernés envoient leurs attestations.

**Attention :** un Slot ne garantit pas qu'un bloc sera effectivement créé. Si le proposer est hors ligne ou ne réussit pas à proposer son bloc, le Slot peut rester vide.

## **3.2. C'est quoi une Epoch ?**

Une Epoch est un ensemble de 32 Slots.

Calcul :

\\[ 32 \times 12 = 384 \text{ secondes} \\]

Donc :

# **6 min 24 s**

**Durée d'une Epoch**

32 Slots × 12 secondes

0

1

2

3

4

5

6

7

8

9

10

11

12

13

14

15

16

17

18

19

20

21

22

23

24

25

26

27

28

29

30

31

32 Slots dans une Epoch

Une Epoch permet notamment de :

- Organiser les assignments des validateurs.
- Organiser les committees.
- Collecter les attestations.
- Calculer les votes nécessaires à la finalité.

Les validateurs actifs sont assignés à des committees afin que chacun puisse participer aux attestations au cours de chaque Epoch.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://ethereum.org\&sz=32)

ethereum.org+1



## **3.3. Visualiser plusieurs Epochs**

[How to run an Ethereum node after the merge | by Ariel Sandez | Truebit | Medium](https://images.openai.com/static-rsc-4/JaiJfOoVqYuYIKfoW2qCMTghYOYgEMIW043ergnopqhzCNY45YEVSh6bRalgOLHMJRchxJSN0FEMDMwSQrCtvsLegzz-B_ra7xdOA7A-j7tVi6NqEkEK7qLRmKVB7FIkDq-WLVAg6XfVza0ShpzvcHbM7Hi3Jpf2FbjU_Vqfs7w?purpose=inline)

[medium.com](https://medium.com/truebit/how-to-run-an-ethereum-node-after-the-merge-da20a239d007?utm_source=chatgpt.com)

Exemple :

| Epoch   | Slots    | Durée      |
| ------- | -------- | ---------- |
| Epoch 0 | 0 à 31   | 6 min 24 s |
| Epoch 1 | 32 à 63  | 6 min 24 s |
| Epoch 2 | 64 à 95  | 6 min 24 s |
| Epoch 3 | 96 à 127 | 6 min 24 s |

Une chose importante : **la finalité est calculée à partir des Epochs et de leurs checkpoints, pas simplement à partir de chaque Slot individuellement.**

# **4. Attestations — Comment les validateurs votent-ils ?**

Maintenant, imaginons que le validateur V1 propose un bloc au Slot 100.

Comment les autres validateurs peuvent-ils dire qu'ils acceptent ce bloc ?

Ils utilisent les **Attestations**.

## **4.1. Définition**

Une Attestation est un message signé par un validateur qui exprime son opinion sur la chaîne Ethereum.

Ce n'est pas simplement un vote « oui » ou « non ».

Une attestation contient notamment trois informations importantes :

1. Head vote : quel bloc le validateur considère comme la tête actuelle de la chaîne ?
2. Source vote : quel est le dernier checkpoint justifié ?
3. Target vote : quel checkpoint correspond à la frontière de l'Epoch actuelle ?

[image](https://www.google.com/s2/favicons?domain=https://ethereum.org\&sz=32)

ethereum.org+1

## **4.2. Exemple pratique**

Imaginons trois validateurs :

- V1 propose le bloc B100.
- V2 reçoit le bloc B100.
- V3 reçoit également le bloc B100.

V2 et V3 vérifient notamment :

- La signature du bloc.
- Les règles du consensus.
- La validité du payload d'exécution fourni par Geth.
- La cohérence avec leur vue de la chaîne.

Ensuite, ils signent leurs attestations.

[Attestations | ethereum.org](https://images.openai.com/static-rsc-4/ZcokxiUhTLJQu-W3Wi-DyCgMtawhkcKXjsJkmtfUZYcuAjVrBgsWKKKzG7Ke748Q5UUA9kaN9esXG-Tpry2OXAbPS_jYmQGsRAWg2MNM05Ov-5w5g29vGTql9GVcvolAH92WWA87lA5i62b_Qk2FFQKdt0Ozhs32BRd1w7sjlg0?purpose=inline)

[ethereum.org](https://ethereum.org/developers/docs/consensus-mechanisms/pos/attestations/?utm_source=chatgpt.com)

### **4.3. Comment une attestation est-elle propagée ?**

Le cycle est le suivant :

1. **Proposition**

   V1 propose un Beacon Block.
2. **Réception**

   Les validateurs du committee reçoivent le bloc.
3. **Vérification**

   Ils vérifient le bloc et son payload d'exécution.
4. **Signature**

   Chaque validateur signe son attestation avec sa clé BLS.
5. **Propagation**

   Les attestations sont diffusées sur les sous-réseaux d'attestation.
6. **Agrégation**

   Les attestations compatibles sont regroupées par les aggregators.
7. **Inclusion**

   Un proposer peut inclure les attestations agrégées dans un bloc.

L'agrégation permet de réduire la quantité de données à transmettre et à stocker.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://ethereum.org\&sz=32)

ethereum.org



# **5. Finality — Quand un bloc devient-il définitif ?**

C'est probablement le concept le plus important de cette semaine.

Imaginons :

Tu envoies 10 ETH à quelqu'un.

La transaction est incluse dans un bloc. Est-ce que cela signifie que ce bloc ne pourra jamais être supprimé ?

Pas nécessairement.

Il faut distinguer trois états :

| État      | Signification                                |
| --------- | -------------------------------------------- |
| Proposed  | Le bloc a été proposé                        |
| Justified | Le checkpoint a obtenu le soutien nécessaire |
| Finalized | Le checkpoint est considéré comme définitif  |

## **5.1. Qu'est-ce qu'un Checkpoint ?**

Un Checkpoint est un point de référence de la Beacon Chain situé au début d'une Epoch.

Par exemple :

- Epoch 10 → Checkpoint 10.
- Epoch 11 → Checkpoint 11.
- Epoch 12 → Checkpoint 12.

Les validateurs votent pour des paires de checkpoints appelées :

- Source checkpoint.
- Target checkpoint.

## **5.2. Comment fonctionne la finalité ?**

Ethereum utilise un mécanisme appelé **Casper FFG (Friendly Finality Gadget)**.

La règle essentielle :

# **2/3**

**Supermajorité du stake**

Au moins deux tiers du poids total des validateurs actifs doivent soutenir le lien entre les checkpoints.

Exemple avec 100 validateurs ayant chacun le même poids :

- 70 validateurs votent correctement.
- 20 validateurs ne votent pas.
- 10 validateurs votent contre.

70 % est supérieur à 66,67 % : le seuil de supermajorité est atteint.

Attention : dans Ethereum réel, les votes sont pondérés par l'Effective Balance des validateurs, et non simplement comptés en nombre de personnes.

## **5.3. Justified et Finalized : quelle différence ?**

Voici un exemple simplifié :

[How does the NEW Ethereum work?](https://images.openai.com/static-rsc-4/OzHXJbiVuBNh03OguYg778kk3DFomHSzhHczSo2TbxP5ijVfEA7ljQCbfiAYvqq8veKOy_H2oXabWFUQ-nXCIeeWjllbA7HW9YkReQiJD4_cT--g3tzEGfjfLPF1rH2hP3Hxy42zOfq6Tmm6le2bytoKkfWRMJzjQUq1BJo82gI?purpose=inline)

[preethikasireddy.com](https://www.preethikasireddy.com/post/how-does-the-new-ethereum-work?utm_source=chatgpt.com)

Imaginons :

1. Le checkpoint de l'Epoch 10 devient Justified.
2. Le checkpoint de l'Epoch 11 reçoit suffisamment de votes comme Target.
3. Le checkpoint 11 devient Justified.
4. Le checkpoint 10 devient Finalized.

Le mécanisme utilise les liens de supermajorité entre les checkpoints successifs.

Donc :

- Justified signifie qu'un checkpoint a obtenu le soutien requis.
- Finalized signifie qu'un checkpoint est confirmé par le mécanisme de finalité.

En conditions normales, Ethereum finalise généralement les blocs en environ deux Epochs, soit environ 12,8 minutes. Ce délai n'est pas une garantie absolue : il dépend de la participation des validateurs.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://ethereum.org\&sz=32)

ethereum.org+1



## **5.4. Pourquoi la finalité est-elle importante ?**

Supposons qu'un attaquant souhaite modifier un bloc déjà finalisé.

Il ne suffit pas de modifier une copie locale de la blockchain.

Il faudrait compromettre la sécurité économique du consensus, avec des conséquences extrêmement coûteuses en ETH mis en jeu.

En particulier, une violation de sécurité impliquant une finalisation contradictoire peut entraîner le Slashing d'au moins un tiers du stake total dans les conditions de sécurité classiques du protocole.

C'est ce qui donne à Ethereum sa finalité économique.

# **6. Comment tout fonctionne ensemble ?**

Maintenant, réunissons les quatre notions étudiées.

[Anatomy of a Slot: The tumultuous 12 seconds during Ethereum slots](https://images.openai.com/static-rsc-4/a8MzOTS9ng0CjczdgjfYksqvkMB0U-HOd6YUCEhVrmUNJc2a6GgOG4SwZ8s-39Z-IuyWuJHmen0kdOyL-EPfqea56ALJVyVZIIZuFBOztOnYvg4_1besBUIVQEfTSyst4eMWWGjRoOGGIYmjyFBFMXaaEGVTVZWQDoGf9N5Y6yM?purpose=inline)

[blocknative.com](https://www.blocknative.com/blog/anatomy-of-a-slot?hs_amp=true\&utm_source=chatgpt.com)

Prenons un scénario complet.

**Situation : un utilisateur envoie une transaction de 1 ETH.**

1. **Transaction**

   L'utilisateur envoie une transaction à Geth via JSON-RPC.
2. **Mempool**

   Geth vérifie et conserve la transaction en attente.
3. **Proposition**

   Le proposer sélectionné pour le Slot demande un Execution Payload à Geth.
4. **Beacon Block**

   Lighthouse construit le Beacon Block qui contient le payload d'exécution.
5. **Propagation**

   Le bloc est diffusé sur le réseau P2P de consensus.
6. **Validation**

   Les autres nœuds Lighthouse transmettent le payload à leur client d'exécution Geth pour vérifier les transactions et l'état résultant.
7. **Attestations**

   Les validateurs signent leurs votes et les propagent.
8. **Fork Choice**

   LMD-GHOST permet de déterminer la tête de la chaîne à partir du poids des attestations.
9. **Finality**

   Casper FFG permet de justifier et de finaliser les checkpoints.

## **6.1. Gasper : la combinaison des deux mécanismes**

Ethereum utilise deux mécanismes complémentaires :

| Mécanisme  | Fonction                            |
| ---------- | ----------------------------------- |
| LMD-GHOST  | Déterminer la tête de la chaîne     |
| Casper FFG | Assurer la finalité des checkpoints |

Leur combinaison est appelée **Gasper**.

C'est important : LMD-GHOST et Casper FFG ne font pas le même travail.

[image](https://www.google.com/s2/favicons?domain=https://ethereum.org\&sz=32)

ethereum.org+1

# **7. Relation avec Geth, Lighthouse et EVA-Guard**

C'est ici que tu dois faire le lien avec ton architecture technique.

[Spin up your own Ethereum node | ethereum.org](https://images.openai.com/static-rsc-4/k-1X9TcAnGnQHoJ_aqeIFmQ4aKRZKjNnd92Efb3sceakcGF8XtBXrrdPJCNCFW1uCXG9K8YLjLtIv8FhiB5_yJpn-DN_K3BMfh01_Fjm0bht1WnYfYZteW6C0nXm8DafOC3QzbgxBP3TEAnWG4pNmXj0820A0Hk0e2UmR3dODpg?purpose=inline)

[ethereum.org](https://ethereum.org/developers/docs/nodes-and-clients/run-a-node/?utm_source=chatgpt.com)

| Composant                   | Responsabilité                                         |
| --------------------------- | ------------------------------------------------------ |
| Geth                        | Exécuter les transactions et maintenir l'état Ethereum |
| Lighthouse Beacon Node      | Participer au consensus, suivre la Beacon Chain        |
| Lighthouse Validator Client | Signer les propositions et attestations                |
| Engine API                  | Connecter Geth et Lighthouse                           |

### **Exemple : que se passe-t-il si Geth rencontre un problème ?**

Supposons que Geth ne répond plus :

1. Lighthouse peut continuer à recevoir les Beacon Blocks.
2. Mais il ne peut pas correctement vérifier les Execution Payloads sans son client d'exécution fonctionnel.
3. Les validateurs risquent de manquer leurs attestations.
4. La participation au consensus peut diminuer.
5. Si suffisamment de poids de validateurs ne participe plus, la finalité peut être interrompue.

C'est précisément le type de dépendance qu'il est intéressant de surveiller dans EVA-Guard.

## **7.1. Quelles métriques surveiller dans EVA-Guard ?**

Je te propose de distinguer les métriques de consensus et les métriques d'exécution.

| Métrique                  | Utilité                                     |
| ------------------------- | ------------------------------------------- |
| Current Slot              | Connaître le Slot actuel                    |
| Current Epoch             | Connaître l'Epoch actuelle                  |
| Peer Count                | Surveiller les connexions P2P               |
| Attestation Participation | Surveiller la participation des validateurs |
| Missed Slots              | Détecter les propositions manquées          |
| Finality Delay            | Détecter un retard de finalité              |
| Justified Epoch           | Connaître le dernier checkpoint justifié    |
| Finalized Epoch           | Connaître le dernier checkpoint finalisé    |
| Validator Status          | Surveiller les validateurs                  |

Tu peux utiliser ces informations pour construire des scénarios de détection :

- Une baisse anormale de participation aux attestations.
- Une augmentation des Missed Slots.
- Une interruption de finalité.
- Une perte de connexions entre les nœuds.
- Une indisponibilité du client Geth.

# **8. Travaux pratiques : observer le consensus avec Lighthouse**

Si tu utilises Lighthouse sur ton réseau Ethereum local, tu peux observer son état via son API HTTP Beacon Node.

### **8.1. Consulter le Slot actuel**

```
curl http://localhost:5052/eth/v1/beacon/headers
```

### **8.2. Consulter les informations de finalité**

```
curl http://localhost:5052/eth/v1/beacon/states/head/finality_checkpoints
```

Tu trouveras notamment :

- `previous_justified`
- `current_justified`
- `finalized`

### **8.3. Consulter les validateurs**

```
curl http://localhost:5052/eth/v1/beacon/states/head/validators
```

### **8.4. Consulter les informations de participation**

```
curl http://localhost:5052/eth/v1/beacon/states/head/validator_balances
```

Ces commandes supposent que l'API HTTP Beacon Node de Lighthouse est activée et accessible sur le port 5052. Les endpoints peuvent retourner des résultats différents selon l'état de synchronisation.

Documentation : [Ethereum Beacon API](https://ethereum.github.io/beacon-APIs/?utm_source=chatgpt.com).

# **9. Résumé de la semaine 4**

Voici la fiche à retenir :

**Proof of Stake**

Les validateurs mettent des ETH en jeu pour participer à la sécurité du réseau.

**Validator**

Participe à la validation, aux propositions et aux attestations.

**Proposer**

Sélectionné pour proposer un bloc dans un Slot.

**Committee**

Groupe de validateurs chargé des attestations.

**Slot**

# **12 secondes**

**Epoch**

# **32 Slots = 6 min 24 s**

**Attestation**

Vote signé sur la tête de chaîne et les checkpoints.

**Finality**

Confirmation économique des checkpoints grâce à une supermajorité d'au moins 2/3 du stake.

## **10. Quiz : vérifie ta compréhension**
---------------------
