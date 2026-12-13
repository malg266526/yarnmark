import type { z } from 'zod';
import {
  applicationRecordsSchema,
  normalizeBackendApplicationRecord,
  requestApi,
  unwrapSubmissions
} from './apiClient.ts';

interface ApplicationsApiConfig<TApplication> {
  url: string;
  recordSchema: z.ZodType<TApplication>;
}

export interface ApplicationsApi<TApplication> {
  parse: (responseBody: unknown) => TApplication[];
  list: (token: string) => Promise<TApplication[]>;
  remove: (token: string, applicationId: string) => Promise<void>;
}

export const createApplicationsApi = <TApplication>({
  url,
  recordSchema
}: ApplicationsApiConfig<TApplication>): ApplicationsApi<TApplication> => {
  const parse = (responseBody: unknown): TApplication[] => {
    const applicationRecords = applicationRecordsSchema.safeParse(unwrapSubmissions(responseBody));

    if (!applicationRecords.success) {
      return [];
    }

    return applicationRecords.data.flatMap((applicationRecord) => {
      const parsedApplication = recordSchema.safeParse(normalizeBackendApplicationRecord(applicationRecord));

      return parsedApplication.success ? [parsedApplication.data] : [];
    });
  };

  const list = async (token: string): Promise<TApplication[]> => parse(await requestApi(url, { token }));

  const remove = async (token: string, applicationId: string): Promise<void> => {
    await requestApi(`${url}/${encodeURIComponent(applicationId)}`, { method: 'DELETE', token });
  };

  return { parse, list, remove };
};
