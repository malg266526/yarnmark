import { afterEach, expect, test } from 'vitest';
import {
  deleteVendorApplication,
  listVendorApplications,
  parseVendorApplications,
  updateVendorApplicationStatus
} from '../vendorsApplicationsApi.ts';
import { VENDOR_FORM_API_URL } from '../vendorFormConstants.ts';
import { ApiRequestError } from '../../apiClient.ts';

interface RecordedRequest {
  url: string;
  init: RequestInit | undefined;
}

const ADMIN_TOKEN = 'admin-token';
const originalFetch = globalThis.fetch;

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

const createVendorApplicationPayload = () => ({
  allocationIteration: null,
  allocationState: 'none' as const,
  assignedStands: [] as string[],
  id: 'application-1',
  status: 'pending' as const,
  submittedAt: '2026-05-11T10:30:00.000Z',
  storeName: 'Shop name',
  attendedBefore: true,
  mainCategory: 'yarns' as const,
  mainCategoryOther: '',
  preferredStands: ['P1'],
  wantsTwoStands: false,
  interestedIfUnavailable: false,
  sponsorshipInterest: null,
  phoneNumber: '+48 123 456 789',
  email: 'vendor@example.com',
  invoiceDetails: 'Invoice details',
  logoFileName: 'logo.png',
  logoDataUrl: 'data:image/png;base64,AAAA',
  logoMimeType: 'image/png',
  logoUrl: null,
  businessDescription: 'Short business description',
  comments: '',
  acceptedStatute: true
});

test('parseVendorApplications returns an empty list for invalid payloads', () => {
  expect(parseVendorApplications(null)).toEqual([]);
  expect(parseVendorApplications('not-a-list')).toEqual([]);
  expect(parseVendorApplications({ foo: 'bar' })).toEqual([]);
});

const createParsedVendorApplication = () => ({ ...createVendorApplicationPayload(), preferredStandGroups: [['P1']] });

test('parseVendorApplications restores a valid payload', () => {
  expect(parseVendorApplications([createVendorApplicationPayload()])).toEqual([createParsedVendorApplication()]);
});

test('parseVendorApplications accepts a payload wrapped in an applications object', () => {
  expect(parseVendorApplications({ applications: [createVendorApplicationPayload()] })).toEqual([
    createParsedVendorApplication()
  ]);
});

test('parseVendorApplications normalizes optional legacy fields and preserves current statuses', () => {
  const legacyApplication = {
    ...createVendorApplicationPayload(),
    allocationState: undefined,
    assignedStands: undefined,
    allocationIteration: undefined,
    preferredStands: ['mgl60s92-lscpjj7', 'mgl65qbi-2kfiih9'],
    sponsorshipInterest: undefined,
    status: 'rejected' as const
  };

  const legacyFieldsWithoutOptionalValues = { ...legacyApplication };

  delete legacyFieldsWithoutOptionalValues.allocationState;
  delete legacyFieldsWithoutOptionalValues.assignedStands;
  delete legacyFieldsWithoutOptionalValues.allocationIteration;
  delete legacyFieldsWithoutOptionalValues.sponsorshipInterest;

  expect(parseVendorApplications([legacyFieldsWithoutOptionalValues])).toEqual([
    {
      ...legacyFieldsWithoutOptionalValues,
      assignedStands: [],
      allocationIteration: null,
      allocationState: 'none',
      preferredStandGroups: [['P2'], ['P3']],
      preferredStands: ['P2', 'P3'],
      sponsorshipInterest: null,
      status: 'rejected'
    }
  ]);
});

test('parseVendorApplications keeps the stands assigned by the backend', () => {
  const application = { ...createVendorApplicationPayload(), assignedStands: ['S12', 'M2'] };

  expect(parseVendorApplications([application])[0].assignedStands).toEqual(['S12', 'M2']);
});

test('parseVendorApplications flattens stands nested in arrays by the backend', () => {
  const [application] = parseVendorApplications([
    { ...createVendorApplicationPayload(), preferredStands: [['P4']], assignedStands: [['P4']] }
  ]);

  expect(application?.preferredStands).toEqual(['P4']);
  expect(application?.assignedStands).toEqual(['P4']);
});

test('parseVendorApplications restores stand pairs sent by the backend as nested lists', () => {
  const [application] = parseVendorApplications([
    {
      ...createVendorApplicationPayload(),
      preferredStands: [
        ['S1', 'S2'],
        ['M4', 'M5']
      ],
      wantsTwoStands: undefined
    }
  ]);

  expect(application?.preferredStands).toEqual(['S1', 'S2', 'M4', 'M5']);
  expect(application?.wantsTwoStands).toBe(true);
});

test('parseVendorApplications keeps a mix of pairs and single stands as separate options', () => {
  const [application] = parseVendorApplications([
    { ...createVendorApplicationPayload(), preferredStands: [['S1', 'S2'], ['P1'], ['S6']], wantsTwoStands: undefined }
  ]);

  expect(application?.preferredStandGroups).toEqual([['S1', 'S2'], ['P1'], ['S6']]);
  expect(application?.preferredStands).toEqual(['S1', 'S2', 'P1', 'S6']);
  expect(application?.wantsTwoStands).toBe(true);
});

test('parseVendorApplications pairs a legacy flat stand list of a vendor who wanted two stands', () => {
  const [application] = parseVendorApplications([
    { ...createVendorApplicationPayload(), preferredStands: ['S1', 'S2', 'M4', 'M5'], wantsTwoStands: true }
  ]);

  expect(application?.preferredStandGroups).toEqual([
    ['S1', 'S2'],
    ['M4', 'M5']
  ]);
});

test('parseVendorApplications keeps single stands sent as one-element lists unpaired', () => {
  const [application] = parseVendorApplications([
    { ...createVendorApplicationPayload(), preferredStands: [['P4'], ['S1']], wantsTwoStands: undefined }
  ]);

  expect(application?.preferredStands).toEqual(['P4', 'S1']);
  expect(application?.wantsTwoStands).toBe(false);
});

test('parseVendorApplications preserves many-to-many assignments and deduplicates only within each application', () => {
  const applications = [
    { ...createVendorApplicationPayload(), id: 'first', assignedStands: ['S1', 'M2', 'P3', 'S1'] },
    { ...createVendorApplicationPayload(), id: 'second', assignedStands: ['S1', 'P3'] }
  ];
  expect(parseVendorApplications(applications).map(({ id, assignedStands }) => ({ id, assignedStands }))).toEqual([
    { id: 'first', assignedStands: ['S1', 'M2', 'P3'] },
    { id: 'second', assignedStands: ['S1', 'P3'] }
  ]);
});

test('parseVendorApplications treats null assigned stands from the backend as no assignments', () => {
  const application = { ...createVendorApplicationPayload(), assignedStands: null };

  expect(parseVendorApplications([application])[0].assignedStands).toEqual([]);
});

test('parseVendorApplications maps a legacy single allocated stand and hall ids to stand indexes', () => {
  const withoutAssignedStands: Partial<ReturnType<typeof createVendorApplicationPayload>> =
    createVendorApplicationPayload();

  delete withoutAssignedStands.assignedStands;

  expect(
    parseVendorApplications([{ ...withoutAssignedStands, allocatedStandId: 'mgl60s92-lscpjj7' }])[0].assignedStands
  ).toEqual(['P2']);
  expect('allocatedStandId' in parseVendorApplications([withoutAssignedStands])[0]).toBe(false);
});

test('parseVendorApplications keeps valid records when one record is malformed', () => {
  const validApplication = createVendorApplicationPayload();
  const malformedApplication = { id: 'broken-application' };

  expect(parseVendorApplications([validApplication, malformedApplication])).toEqual([createParsedVendorApplication()]);
});

test('parseVendorApplications maps the backend submissions payload', () => {
  const backendSubmission = {
    id: 'cbabae3e-ad5e-4c27-8259-ecf7000b0f1a',
    storeName: 'ij',
    email: 'vendor@example.com',
    phoneNumber: '665810411',
    businessDescription: 'desc',
    mainCategory: 'ceramics',
    mainCategoryOther: '',
    preferredStands: ['S2', 'P2'],
    attendedBefore: true,
    interestedIfUnavailable: false,
    sponsorshipInterest: false,
    acceptedStatute: true,
    invoiceDetails: 'invoice',
    logoUrl: '/vendors/logo.webp',
    logoOriginalFilename: 'profilowe.JPG',
    status: 'pending',
    statusUpdatedAt: null,
    createdAt: '2026-10-03 19:17:03'
  };

  const [application] = parseVendorApplications({ submissions: [backendSubmission] });

  expect(application.id).toBe(backendSubmission.id);
  expect(application.status).toBe('pending');
  expect(application.submittedAt).toBe('2026-10-03 19:17:03');
  expect(application.logoFileName).toBe('profilowe.JPG');
  expect(application.logoUrl).toBe('https://yarnmark-api.com/vendors/logo.webp');
  expect(application.allocationState).toBe('none');
});

test('listVendorApplications fetches applications from the backend with the admin token', async () => {
  const requests = stubFetch(200, [createVendorApplicationPayload()]);

  const applications = await listVendorApplications(ADMIN_TOKEN);

  expect(applications).toEqual([createParsedVendorApplication()]);
  expect(requests.length).toBe(1);
  expect(requests[0].url).toBe(VENDOR_FORM_API_URL);
  expect(requests[0].init?.method).toBe('GET');
  expect(requests[0].init?.credentials).toBe('include');
  expect(requests[0].init?.headers).toEqual({ Authorization: `Bearer ${ADMIN_TOKEN}` });
});

test('listVendorApplications throws when the backend rejects the request', async () => {
  stubFetch(401, { error: 'Not authenticated' });

  await expect(listVendorApplications(ADMIN_TOKEN)).rejects.toThrow(ApiRequestError);
});

test('deleteVendorApplication deletes the selected application with the admin token', async () => {
  const requests = stubFetch(200, {});

  await deleteVendorApplication(ADMIN_TOKEN, 'application/1');

  expect(requests[0].url).toBe(`${VENDOR_FORM_API_URL}/application%2F1`);
  expect(requests[0].init?.method).toBe('DELETE');
  expect(requests[0].init?.credentials).toBe('include');
  expect(requests[0].init?.headers).toEqual({ Authorization: `Bearer ${ADMIN_TOKEN}` });
});

test('deleteVendorApplication throws when the backend rejects the deletion', async () => {
  stubFetch(404, null);

  await expect(deleteVendorApplication(ADMIN_TOKEN, 'unknown-id')).rejects.toThrow(ApiRequestError);
});

test('updateVendorApplicationStatus sends assigned stands and status to the application endpoint', async () => {
  const requests = stubFetch(200, {});

  await updateVendorApplicationStatus(ADMIN_TOKEN, 'application/1', ['S1', 'M2'], 'stand-assigned', []);

  expect(requests[0].url).toBe(`${VENDOR_FORM_API_URL}/application%2F1`);
  expect(requests[0].init?.method).toBe('PATCH');
  expect(requests[0].init?.body).toBe(JSON.stringify({ assignedStands: [['S1'], ['M2']], status: 'stand-assigned' }));
  expect(requests[0].init?.headers).toEqual({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${ADMIN_TOKEN}`
  });
});

test('updateVendorApplicationStatus throws when the backend rejects the update', async () => {
  stubFetch(404, null);

  await expect(updateVendorApplicationStatus(ADMIN_TOKEN, 'unknown-id', [], 'accepted', [])).rejects.toThrow(
    ApiRequestError
  );
});

test('updating one application can share stands and clear its assignments independently', async () => {
  const requests = stubFetch(200, {});
  await updateVendorApplicationStatus(ADMIN_TOKEN, 'first', ['S1', 'M2', 'P3'], 'accepted', []);
  await updateVendorApplicationStatus(ADMIN_TOKEN, 'second', ['S1', 'P3'], 'accepted', []);
  await updateVendorApplicationStatus(ADMIN_TOKEN, 'first', [], 'accepted', []);
  expect(requests.map(({ init }) => JSON.parse(init?.body as string))).toEqual([
    { assignedStands: [['S1'], ['M2'], ['P3']], status: 'accepted' },
    { assignedStands: [['S1'], ['P3']], status: 'accepted' },
    { assignedStands: [], status: 'accepted' }
  ]);
  expect(requests[2].url.endsWith('/first')).toBeTruthy();
});

test('updateVendorApplicationStatus sends an assigned preferred pair as one group', async () => {
  const requests = stubFetch(200, {});

  await updateVendorApplicationStatus(ADMIN_TOKEN, 'mixed', ['P1', 'S2', 'S1'], 'stand-assigned', [
    ['S1', 'S2'],
    ['P1']
  ]);

  expect(JSON.parse(requests[0].init?.body as string)).toEqual({
    assignedStands: [['P1'], ['S1', 'S2']],
    status: 'stand-assigned'
  });
});
