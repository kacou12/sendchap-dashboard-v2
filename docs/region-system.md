# Système de régions monétaires

## Vue d'ensemble

Le dashboard est organisé par **régions monétaires** (et non par continent géographique).
Chaque région correspond à une devise et regroupe un ou plusieurs pays.

```
uemoa  → XOF  — SN, CI, ML, BF, NE, TG, BJ   (7 pays)
cemac  → XAF  — CM, GA, CG, TD, CF             (5 pays)
europe → EUR  — FR, BE                          (2 pays, entrée groupée)
canada → CAD  — CA                              (1 pays, entrée groupée)
```

Le **scope** est transmis dans l'URL sous la forme `/:scope/...` (ex : `/uemoa/dashboard`).
Il est persisté dans le store Pinia `useScopeStore` (localStorage).

---

## Architecture — fichiers clés

| Fichier                                           | Rôle                                                                                |
| ------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `src/shared/types/continent.types.ts`             | Type `Region`, interfaces `RegionConfig`, `CountryWithRegion`, `ScopeContext`       |
| `src/core/config/continents.config.ts`            | `REGIONS_CONFIG`, `COUNTRY_CODE_TO_REGION`, `getCountryRegion()`, `isValidRegion()` |
| `src/core/router/routes.config.ts`                | `ROUTE_AVAILABILITY` — quelle route est disponible pour quelle région               |
| `src/core/router/guards.ts`                       | Guard `requiresAuth` — valide le scope dans l'URL                                   |
| `src/shared/composables/useScope.ts`              | Store Pinia `useScopeStore` — `scope` courant + computed `isUEMOA`, `isCEMAC`, etc. |
| `src/shared/components/countrySelect.vue`         | Sélecteur pays — affichage individuel (UEMOA/CEMAC) ou groupé (Europe/Canada)       |
| `src/features/auth/views/RegionSelectionView.vue` | Page de sélection de région au login                                                |

---

## Flux de navigation

```
1. Utilisateur se connecte
2. → RegionSelectionView : liste les régions actives (REGIONS_CONFIG.filter(enabled))
3. → selectRegion(region) : setScope(region) + router.push({ scope: region })
4. → Guard requiresAuth :
     a. isValidRegion(scope) ?            sinon → RegionSelectionView
     b. scope europe/canada → hasRemittanceRouteAuthority ?  sinon → RegionSelectionView
     c. ROUTE_AVAILABILITY[routeName].includes(region) ?     sinon → RegionSelectionView
     d. setScope(scope) dans le store
5. → Vue chargée avec scope courant
```

---

## Computed disponibles dans les composants

```ts
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'

const { isUEMOA, isCEMAC, isCFA, isEurope, isCanada } = storeToRefs(useScopeStore())

// isUEMOA  → scope === 'uemoa'
// isCEMAC  → scope === 'cemac'
// isCFA    → isUEMOA || isCEMAC  (zones CFA africaines)
// isEurope → scope === 'europe'
// isCanada → scope === 'canada'
// isAfrique → alias déprécié de isCFA
```

---

## Affichage dans le sélecteur pays (countrySelect.vue)

| Région   | Comportement                                                    |
| -------- | --------------------------------------------------------------- |
| `uemoa`  | Chaque pays listé individuellement (drapeau via URL flagcdn)    |
| `cemac`  | Chaque pays listé individuellement (drapeau via URL flagcdn)    |
| `europe` | Une seule entrée "Europe" avec emoji 🇪🇺 (`id = 'europe-group'`) |
| `canada` | Une seule entrée "Canada" avec emoji 🇨🇦 (`id = 'canada-group'`) |

La sélection d'une entrée groupée navigue vers `/:region/dashboard` avec `setScope(region)`.

---

## Disponibilité des routes par région (`ROUTE_AVAILABILITY`)

```ts
// Toutes régions
dashboard, users-management, transactions-management, administration, settings, ...

// UEMOA + CEMAC + Europe (pas Canada)
gift-card-management, aggregator-switch, recent-refund-transactions, airtimes-transactions, ...

// UEMOA + CEMAC uniquement
benefit, benefit-current-month, benefit-past-months
```

Si une route n'est pas dans `ROUTE_AVAILABILITY`, elle est accessible pour toutes les régions
(pas de restriction appliquée par le guard).

---

## Autorité remittance

Les scopes `europe` et `canada` nécessitent l'autorité **remittance** :

```ts
// guards.ts
const needsRemittanceCheck = ['europe', 'canada'].includes(scope)
if (needsRemittanceCheck && !hasRemittanceRouteAuthority(to)) {
  return { name: AppRoute.REGION_SELECTION.name }
}

// useScope.ts
const hasRemittance = computed(() => hasAmericaAuthority.value || hasEuropeAuthority.value)
```

---

## Ajouter une nouvelle région — procédure complète

### Exemple : ajouter `maghreb` → MAD (Maroc, Tunisie, Algérie)

### Étape 1 — Déclarer le type

**`src/shared/types/continent.types.ts`**

```ts
export type Region = 'uemoa' | 'cemac' | 'europe' | 'canada' | 'maghreb'
```

### Étape 2 — Configurer la région

**`src/core/config/continents.config.ts`**

```ts
// 1. Ajouter les codes ISO dans COUNTRY_CODE_TO_REGION
MA: 'maghreb', // Maroc
TN: 'maghreb', // Tunisie
DZ: 'maghreb', // Algérie

// 2. Ajouter les noms dans COUNTRY_NAME_TO_REGION
maroc: 'maghreb',
'maroc (royaume du)': 'maghreb',
tunisie: 'maghreb',
algérie: 'maghreb',

// 3. Ajouter dans REGIONS_CONFIG
{
  value: 'maghreb',
  label: 'Maghreb',
  emoji: '🌙',
  currency: 'MAD',
  enabled: true,
  countries: ['MA', 'TN', 'DZ'],
},

// 4. Ajouter dans VALID_REGIONS
export const VALID_REGIONS: Region[] = ['uemoa', 'cemac', 'europe', 'canada', 'maghreb']
```

### Étape 3 — Déclarer la disponibilité des routes

**`src/core/router/routes.config.ts`**

Ajouter `'maghreb'` dans chaque tableau de routes où la nouvelle région doit avoir accès :

```ts
dashboard: ['uemoa', 'cemac', 'europe', 'canada', 'maghreb'],
'users-management': ['uemoa', 'cemac', 'europe', 'canada', 'maghreb'],
// etc.
```

### Étape 4 — Ajouter les computed dans le scope store

**`src/shared/composables/useScope.ts`**

```ts
const isMaghreb = computed(() => scope.value === 'maghreb')

return {
  // ...existant...
  isMaghreb,
}
```

### Étape 5 — Décider du mode d'affichage dans countrySelect.vue

**`src/shared/components/countrySelect.vue`**

**Option A — entrée groupée** (comme Europe/Canada, si la région ne filtre pas par pays) :

```ts
const GROUP_REGIONS: Region[] = ['europe', 'canada', 'maghreb']

const GROUP_META: Record<string, DisplayEntry> = {
  // ...existant...
  maghreb: {
    id: 'maghreb-group',
    x_id: 'maghreb',
    name: 'Maghreb',
    code: 'MA',
    iso_code: 'MA',
    phonenumber_length: 0,
    flag: '🌙',
    remittance_enabled: true,
    region: 'maghreb',
    isRegionGroup: true,
  },
}
```

**Option B — pays individuels** (comme UEMOA/CEMAC) :
Ne rien changer dans `countrySelect.vue` — les pays Maghreb s'afficheront automatiquement
individuellement car ils ne sont pas dans `GROUP_REGIONS`.

### Étape 6 — Autorité remittance (si nécessaire)

Si la nouvelle région nécessite une autorité spéciale (comme europe/canada) :

**`src/core/router/guards.ts`**

```ts
const needsRemittanceCheck = ['europe', 'canada', 'maghreb'].includes(scope)
```

**`src/shared/composables/useScope.ts`**

```ts
const hasRemittanceRouteAuthority = (to: RouteLocationNormalized): boolean => {
  if (hasRemittance.value && ['europe', 'canada', 'maghreb'].includes(to.params.scope as string)) {
    return true
  }
  return false
}
```

### Étape 7 — Vues dédiées (si nécessaire)

Si la nouvelle région a des vues spécifiques (comme `DashboardEuropeView`, `UsersManagementEuropeView`) :

- Dupliquer les vues Europe et renommer en `*MaghrebView`
- Créer les services/queries/stores correspondants en suivant le pattern `*-europe-*` → `*-maghreb-*`
- Déclarer les routes dans le router

---

## Checklist résumée

```
[ ] continent.types.ts    → ajouter la valeur dans le type Region
[ ] continents.config.ts  → COUNTRY_CODE_TO_REGION, COUNTRY_NAME_TO_REGION, REGIONS_CONFIG, VALID_REGIONS
[ ] routes.config.ts      → ROUTE_AVAILABILITY (routes autorisées)
[ ] useScope.ts           → computed isMaRegion
[ ] countrySelect.vue     → GROUP_REGIONS + GROUP_META (si entrée groupée)
[ ] guards.ts             → needsRemittanceCheck (si autorité requise)
[ ] Vues dédiées          → si logique métier spécifique à la région
```
