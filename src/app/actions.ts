'use server';

import { filterAnomalousTraffic } from '@/ai/flows/filter-anomalous-traffic';
import type { FilterAnomalousTrafficInput } from '@/ai/flows/filter-anomalous-traffic';

export async function analyzeTraffic(input: FilterAnomalousTrafficInput) {
  try {
    const result = await filterAnomalousTraffic(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to analyze traffic. Please check your input and try again.' };
  }
}
