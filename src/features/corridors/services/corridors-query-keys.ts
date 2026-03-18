export const corridorsQueryKeys = {
  all: ['corridors'] as const,
  local: () => [...corridorsQueryKeys.all, 'local'] as const,
  uemoa: () => [...corridorsQueryKeys.all, 'uemoa'] as const,
  external: () => [...corridorsQueryKeys.all, 'external'] as const,
  settings: () => [...corridorsQueryKeys.all, 'settings'] as const,
}
