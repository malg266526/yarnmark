import { afterEach, expect, test } from 'vitest';
import {
  deleteWorkshopApplication,
  listWorkshopApplications,
  parseWorkshopApplications,
  updateWorkshopApplicationStatus
} from '../workshopsApplicationsApi.ts';
import { WORKSHOP_FORM_API_URL } from '../workshopFormConstants.ts';
import { ApiRequestError } from '../../apiClient.ts';
import type { WorkshopFormState } from '../workshopFormTypes.ts';

interface RecordedRequest {
  url: string;
  init: RequestInit | undefined;
}

const ADMIN_TOKEN = 'admin-token';
const originalFetch = globalThis.fetch;

const createWorkshopFormState = (overrides: Partial<WorkshopFormState> = {}): WorkshopFormState => ({
  tutorName: 'Anna Kowalska',
  workshopTitle: 'Crochet basics',
  description: 'A short workshop description.',
  hostDescription: 'A short tutor description.',
  minParticipants: 4,
  maxParticipants: 10,
  experienceLevel: 'beginner',
  duration: '3h',
  participantsShouldBring: 'Own crochet hook.',
  roomRequirements: 'Tables and power access.',
  requiredEquipment: 'Flipchart, monitor.',
  grossPricePerParticipant: 50,
  suggestedMaxPrice: 80,
  contractType: 'invoice',
  contractTypeOther: '',
  additionalInfo: '',
  logoFileName: 'logo.png',
  logoDataUrl: 'data:image/png;base64,AAAA',
  logoMimeType: 'image/png',
  phoneNumber: '+48 123 456 789',
  email: 'tutor@example.com',
  ...overrides
});

const createWorkshopApplication = (overrides: Partial<WorkshopFormState> = {}) => ({
  ...createWorkshopFormState(overrides),
  id: 'application-1',
  logoUrl: null,
  status: 'rejected' as const,
  submittedAt: '2026-05-11T10:30:00.000Z'
});

const stubFetch = (status: number, responseBody: unknown) => {
  const requests: RecordedRequest[] = [];

  globalThis.fetch = (async (url: string, init?: RequestInit) => {
    requests.push({ url, init });

    return new Response(JSON.stringify(responseBody), { status });
  }) as typeof fetch;

  return requests;
};

afterEach(() => {
  globalThis.fetch = originalFetch;
});

test('listWorkshopApplications fetches applications from the backend with the admin token', async () => {
  const application = createWorkshopApplication();
  const requests = stubFetch(200, [application]);

  const applications = await listWorkshopApplications(ADMIN_TOKEN);

  expect(applications).toEqual([application]);
  expect(requests.length).toBe(1);
  expect(requests[0].url).toBe(WORKSHOP_FORM_API_URL);
  expect(requests[0].init?.method).toBe('GET');
  expect(requests[0].init?.credentials).toBe('include');
  expect(requests[0].init?.headers).toEqual({ Authorization: `Bearer ${ADMIN_TOKEN}` });
});

test('listWorkshopApplications throws when the backend rejects the request', async () => {
  stubFetch(401, { error: 'Not authenticated' });

  await expect(listWorkshopApplications(ADMIN_TOKEN)).rejects.toThrow(ApiRequestError);
});

test('updateWorkshopApplicationStatus sends the new status to the application endpoint', async () => {
  const requests = stubFetch(200, {});

  await updateWorkshopApplicationStatus(ADMIN_TOKEN, 'application-1', 'accepted');

  expect(requests[0].url).toBe(`${WORKSHOP_FORM_API_URL}/application-1`);
  expect(requests[0].init?.method).toBe('PATCH');
  expect(requests[0].init?.body).toBe(JSON.stringify({ status: 'accepted' }));
  expect(requests[0].init?.headers).toEqual({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${ADMIN_TOKEN}`
  });
});

test('updateWorkshopApplicationStatus throws when the backend rejects the update', async () => {
  stubFetch(404, null);

  await expect(updateWorkshopApplicationStatus(ADMIN_TOKEN, 'unknown-id', 'accepted')).rejects.toThrow(ApiRequestError);
});

test('deleteWorkshopApplication deletes the selected application with the admin token', async () => {
  const requests = stubFetch(200, {});

  await deleteWorkshopApplication(ADMIN_TOKEN, 'application/1');

  expect(requests[0].url).toBe(`${WORKSHOP_FORM_API_URL}/application%2F1`);
  expect(requests[0].init?.method).toBe('DELETE');
  expect(requests[0].init?.credentials).toBe('include');
  expect(requests[0].init?.headers).toEqual({ Authorization: `Bearer ${ADMIN_TOKEN}` });
});

test('deleteWorkshopApplication throws when the backend rejects the deletion', async () => {
  stubFetch(404, null);

  await expect(deleteWorkshopApplication(ADMIN_TOKEN, 'unknown-id')).rejects.toThrow(ApiRequestError);
});

test('parseWorkshopApplications drops malformed records but keeps valid ones', () => {
  const validApplication = createWorkshopApplication();
  const malformedApplication = { id: 'broken-application' };

  expect(parseWorkshopApplications([validApplication, malformedApplication])).toEqual([validApplication]);
});

test('parseWorkshopApplications returns an empty list for a payload that is not a list', () => {
  expect(parseWorkshopApplications(null)).toEqual([]);
  expect(parseWorkshopApplications({ foo: 'bar' })).toEqual([]);
});

test('parseWorkshopApplications accepts a payload wrapped in an applications object', () => {
  const application = createWorkshopApplication();

  expect(parseWorkshopApplications({ applications: [application] })).toEqual([application]);
});

test('parseWorkshopApplications defaults a missing status to "pending"', () => {
  const applicationWithoutStatus = {
    ...createWorkshopFormState(),
    id: 'application-1',
    submittedAt: '2026-05-11T10:30:00.000Z'
  };

  expect(parseWorkshopApplications([applicationWithoutStatus])).toEqual([
    { ...applicationWithoutStatus, logoUrl: null, status: 'pending' }
  ]);
});

test('parseWorkshopApplications maps the backend submissions payload', () => {
  const backendSubmission = {
    id: '9c00ee02-db21-4cc6-91f1-2e378b9162d2',
    tutorName: 'Anna Kowalska',
    email: 'tutor@example.com',
    phoneNumber: '+48123456789',
    workshopTitle: 'Crochet basics',
    description: 'A short workshop description.',
    experienceLevel: 'advanced',
    contractType: 'commission',
    contractTypeOther: '',
    grossPricePerParticipant: 54,
    minParticipants: 4,
    maxParticipants: 7,
    duration: '5h',
    roomRequirements: '',
    requiredEquipment: '',
    participantsShouldBring: 'Own crochet hook.',
    additionalInfo: '',
    logoUrl: '/workshops/logo.webp',
    logoOriginalFilename: 'profilowe.JPG',
    status: 'pending',
    statusUpdatedAt: null,
    createdAt: '2026-10-05 14:35:49'
  };

  const [application] = parseWorkshopApplications({ submissions: [backendSubmission] });

  expect(application.id).toBe(backendSubmission.id);
  expect(application.status).toBe('pending');
  expect(application.submittedAt).toBe('2026-10-05 14:35:49');
  expect(application.logoFileName).toBe('profilowe.JPG');
  expect(application.logoDataUrl).toBe(null);
  expect(application.logoUrl).toBe('https://yarnmark-api.com/workshops/logo.webp');
  expect(application.hostDescription).toBe('');
  expect(application.suggestedMaxPrice).toBe(null);
});

test('parseWorkshopApplications keeps the suggested max price sent by the backend', () => {
  const [application] = parseWorkshopApplications([{ ...createWorkshopApplication(), suggestedMaxPrice: 79.99 }]);

  expect(application.suggestedMaxPrice).toBe(79.99);
});

test('parseWorkshopApplications keeps the host description sent by the backend', () => {
  const [application] = parseWorkshopApplications([
    { ...createWorkshopApplication(), hostDescription: 'Tutor with ten years of experience.' }
  ]);

  expect(application.hostDescription).toBe('Tutor with ten years of experience.');
});

test('parseWorkshopApplications treats a null host description as empty', () => {
  const [application] = parseWorkshopApplications([{ ...createWorkshopApplication(), hostDescription: null }]);

  expect(application.hostDescription).toBe('');
});
