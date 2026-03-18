import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { corridorsQueryKeys } from '../services/corridors-query-keys'
import {
  fetchCountrySettings,
  fetchExternalCorridors,
  fetchLocalFees,
  fetchUemoaCorridors,
  updateCountrySetting,
  updateExternalCorridor,
  updateLocalFee,
  updateUemoaCorridor,
} from '../services/corridors-service'
import type { UpdateFeePayload, UpdateSettingPayload } from '../services/corridors-type'

export function useLocalFeesQuery() {
  return useQuery({
    queryKey: corridorsQueryKeys.local(),
    queryFn: fetchLocalFees,
  })
}

export function useUemoaCorridorsQuery() {
  return useQuery({
    queryKey: corridorsQueryKeys.uemoa(),
    queryFn: fetchUemoaCorridors,
  })
}

export function useExternalCorridorsQuery() {
  return useQuery({
    queryKey: corridorsQueryKeys.external(),
    queryFn: fetchExternalCorridors,
  })
}

export function useUpdateLocalFeeMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateFeePayload }) =>
      updateLocalFee(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: corridorsQueryKeys.local() }),
  })
}

export function useUpdateUemoaCorridorMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateFeePayload }) =>
      updateUemoaCorridor(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: corridorsQueryKeys.uemoa() }),
  })
}

export function useUpdateExternalCorridorMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateFeePayload }) =>
      updateExternalCorridor(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: corridorsQueryKeys.external() }),
  })
}

export function useCountrySettingsQuery() {
  return useQuery({
    queryKey: corridorsQueryKeys.settings(),
    queryFn: fetchCountrySettings,
  })
}

export function useUpdateCountrySettingMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateSettingPayload }) =>
      updateCountrySetting(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: corridorsQueryKeys.settings() }),
  })
}
