export const switchAggregatorsQueryKeys = {
  all: ['switch-aggregators'] as const,
  byCountry: (countryCode: string) => ['switch-aggregators', countryCode] as const,
}
