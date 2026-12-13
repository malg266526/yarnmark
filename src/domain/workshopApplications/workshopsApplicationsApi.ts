import { z } from 'zod';
import type { WorkshopApplication, WorkshopApplicationStatus } from './workshopFormSubmission.ts';
import { requestApi, resolveApiAssetUrl } from '../apiClient.ts';
import { createApplicationsApi } from '../applicationsApi.ts';
import { workshopFormStateSchema } from './workshopFormSchema.ts';
import { WORKSHOP_FORM_API_URL } from './workshopFormConstants.ts';

const DEFAULT_WORKSHOP_APPLICATION_STATUS: WorkshopApplicationStatus = 'pending';

const workshopApplicationStatusSchema = z
  .enum(['pending', 'rejected', 'accepted'])
  .optional()
  .transform((status): WorkshopApplicationStatus => status ?? DEFAULT_WORKSHOP_APPLICATION_STATUS);

const workshopApplicationRecordSchema = workshopFormStateSchema.extend({
  id: z.string(),
  logoUrl: z
    .string()
    .nullable()
    .optional()
    .transform((logoUrl) => resolveApiAssetUrl(logoUrl)),
  status: workshopApplicationStatusSchema,
  submittedAt: z.string()
});

const workshopsApplicationsApi = createApplicationsApi<WorkshopApplication>({
  url: WORKSHOP_FORM_API_URL,
  recordSchema: workshopApplicationRecordSchema
});

export const parseWorkshopApplications = workshopsApplicationsApi.parse;

export const listWorkshopApplications = workshopsApplicationsApi.list;

export const deleteWorkshopApplication = workshopsApplicationsApi.remove;

export const updateWorkshopApplicationStatus = async (
  token: string,
  applicationId: string,
  status: WorkshopApplicationStatus
): Promise<void> => {
  await requestApi(`${WORKSHOP_FORM_API_URL}/${encodeURIComponent(applicationId)}`, {
    method: 'PATCH',
    body: { status },
    token
  });
};
