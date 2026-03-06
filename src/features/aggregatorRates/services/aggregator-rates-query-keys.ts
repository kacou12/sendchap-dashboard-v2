export const aggregatorRatesQueryKeys = {
  all: ['aggregator-rates'] as const,
  aggregators: () => [...aggregatorRatesQueryKeys.all, 'aggregators'] as const,
  direct: () => [...aggregatorRatesQueryKeys.all, 'direct'] as const,
}
