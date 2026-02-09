import { type InjectionKey, type Ref } from 'vue'

// Définir l'interface pour les propriétés que nous voulons fournir
interface SidebarState {
  isSidebarExpanded: Ref<boolean>
  toggleSidebarExpanded: () => void
}

// Créer une clé d'injection typée
export const sidebarStateKey: InjectionKey<SidebarState> = Symbol('sidebarState')
