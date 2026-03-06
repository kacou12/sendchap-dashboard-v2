export const horsUemoaQueryKeys = {
  all: () => ['hors-uemoa'] as const,
  destinations: () => [...horsUemoaQueryKeys.all(), 'destinations'] as const,
}
