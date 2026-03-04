import {
  createCountryUemoaApi,
  deleteCountryUemoaApi,
  fetchCountriesUemoaApi,
  fetchCountryUemoaByIdApi,
  updateCountryUemoaApi,
} from './countries-uemoa-api'
import type {
  CountriesUemoaFilters,
  CountryUemoaCreatePayload,
  CountryUemoaUpdatePayload,
} from './countries-uemoa-type'

export async function fetchCountriesUemoa(filters: CountriesUemoaFilters) {
  const res = await fetchCountriesUemoaApi(filters)
  return res?.data
}

export async function fetchCountryUemoaById(id: string) {
  const res = await fetchCountryUemoaByIdApi(id)
  return res?.data
}

export async function createCountryUemoa(data: CountryUemoaCreatePayload) {
  const res = await createCountryUemoaApi(data)
  return res?.data
}

export async function updateCountryUemoa(id: string, data: CountryUemoaUpdatePayload) {
  const res = await updateCountryUemoaApi(id, data)
  return res?.data
}

export async function deleteCountryUemoa(id: string) {
  const res = await deleteCountryUemoaApi(id)
  return res?.data
}
