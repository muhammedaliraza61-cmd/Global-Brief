/**
 * Security Rules Specification Verification Matrix for Insight Pakistan
 * Documents the 12 adversarial "Dirty Dozen" assertions enforced by firestore.rules.
 */

export interface SecurityTestCase {
  id: string;
  attackVector: string;
  targetPath: string;
  expectedResult: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_SECURITY_CASES: SecurityTestCase[] = [
  {
    id: 'DD-01',
    attackVector: 'Unauthenticated read on /users/userA',
    targetPath: '/users/userA',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-02',
    attackVector: 'Cross-user profile read by userB on /users/userA',
    targetPath: '/users/userA',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-03',
    attackVector: 'Unverified email write attempt on /users/userA',
    targetPath: '/users/userA',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-04',
    attackVector: 'UID spoofing inside speech draft payload',
    targetPath: '/users/userA/speeches/speech1',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-05',
    attackVector: 'Shadow field injection (isAdmin: true) on profile create',
    targetPath: '/users/userA',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-06',
    attackVector: 'Oversized or invalid characters in document ID',
    targetPath: '/users/userA/speeches/bad$id',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-07',
    attackVector: 'Client-forged createdAt timestamp not equal to request.time',
    targetPath: '/users/userA/quizAttempts/attempt1',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-08',
    attackVector: 'Attempt to mutate immutable uid or createdAt on update',
    targetPath: '/users/userA/speeches/speech1',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-09',
    attackVector: 'Value poisoning with unsupported theme enum or oversized string',
    targetPath: '/users/userA',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-10',
    attackVector: 'Array exhaustion exceeding 100 entries in vocabMastered',
    targetPath: '/users/userA',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-11',
    attackVector: 'Orphan subcollection creation before parent /users/{userId} exists',
    targetPath: '/users/userA/goals/goal1',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-12',
    attackVector: 'Cross-user list query on /users/userA/quizAttempts',
    targetPath: '/users/userA/quizAttempts',
    expectedResult: 'PERMISSION_DENIED',
  },
];
