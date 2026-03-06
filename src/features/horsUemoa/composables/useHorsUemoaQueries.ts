import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { horsUemoaQueryKeys } from '../services/hors-uemoa-query-keys'
import {
  fetchHorsUemoaDestinations,
  createHorsUemoaDestination,
  updateHorsUemoaDestination,
  deleteHorsUemoaDestination,
} from '../services/hors-uemoa-service'
import type {
  CreateHorsUemoaDestinationPayload,
  UpdateHorsUemoaDestinationPayload,
} from '../services/hors-uemoa-type'

export function useHorsUemoaDestinationsQuery() {
  return useQuery({
    queryKey: horsUemoaQueryKeys.destinations(),
    queryFn: fetchHorsUemoaDestinations,
  })
}

export function useCreateHorsUemoaDestinationMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateHorsUemoaDestinationPayload) => createHorsUemoaDestination(data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: horsUemoaQueryKeys.destinations() }),
  })
}

export function useUpdateHorsUemoaDestinationMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateHorsUemoaDestinationPayload }) =>
      updateHorsUemoaDestination(id, data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: horsUemoaQueryKeys.destinations() }),
  })
}

export function useDeleteHorsUemoaDestinationMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteHorsUemoaDestination(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: horsUemoaQueryKeys.destinations() }),
  })
}
