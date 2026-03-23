import { User, Policy, Acknowledgment } from '@/lib/types';
import { formatISO, subDays } from 'date-fns';

let users: User[] = [
  { id: '1', email: 'hr@compli.track', name: 'Alex HR', role: 'HR', lastLogin: formatISO(subDays(new Date(), 2)) },
  { id: '2', email: 'xtz@nickelfox.com', name: 'Nickel Fox', role: 'Employee', lastLogin: formatISO(subDays(new Date(), 1)) },
  { id: '3', email: 'manager@compli.track', name: 'Taylor Manager', role: 'Employee', lastLogin: formatISO(subDays(new Date(), 5)) },
  { id: '4', email: 'dev@compli.track', name: 'Jordan Developer', role: 'Employee', lastLogin: formatISO(subDays(new Date(), 10)) },
];

let policies: Policy[] = [
  {
    id: 'p1',
    title: 'Remote Work Policy',
    version: '1.2',
    description: 'Guidelines for working outside the office.',
    content: `
# Remote Work Policy

## 1. Introduction
This policy outlines the guidelines and expectations for employees working remotely. Our goal is to ensure productivity, communication, and work-life balance.

## 2. Eligibility
All full-time employees are eligible for remote work, subject to manager approval. Eligibility depends on job role, performance, and business needs.

## 3. Work Hours
Remote employees are expected to be available during standard business hours, 9:00 AM to 5:00 PM, unless otherwise agreed with their manager.

## 4. Communication
Employees must maintain regular communication with their teams via Slack, email, and scheduled video calls.

## 5. Equipment
The company will provide necessary equipment, including a laptop and software. Employees are responsible for maintaining a secure and ergonomic home office setup.
    `,
    effectiveDate: formatISO(new Date(2023, 0, 15)),
    createdAt: formatISO(new Date(2023, 0, 1)),
  },
  {
    id: 'p2',
    title: 'Code of Conduct',
    version: '2.0',
    description: 'Expected standards of behavior for all employees.',
    content: `
# Employee Code of Conduct

## 1. Purpose
This Code of Conduct applies to all employees and outlines the expected standards of behavior. We are committed to maintaining a respectful and professional workplace.

## 2. Core Principles
- **Respect:** Treat all colleagues, clients, and partners with dignity and respect.
- **Integrity:** Act with honesty and transparency in all business dealings.
- **Inclusivity:** Foster a diverse and inclusive environment free from harassment and discrimination.

## 3. Confidentiality
Employees must protect confidential company information and not disclose it to unauthorized parties.

## 4. Compliance with Laws
All employees must comply with applicable laws and regulations.
    `,
    effectiveDate: formatISO(new Date(2022, 5, 1)),
    createdAt: formatISO(new Date(2022, 4, 15)),
  },
  {
    id: 'p3',
    title: 'Paid Time Off (PTO) Policy',
    version: '1.0',
    description: 'Details on vacation, sick leave, and personal days.',
    content: `
# Paid Time Off (PTO) Policy

## 1. Overview
This policy covers all forms of paid leave, including vacation, sick days, and personal time.

## 2. Accrual
Full-time employees accrue PTO at a rate of 1.5 days per month, for a total of 18 days per year.

## 3. Requesting Time Off
All PTO requests must be submitted through the HR portal at least two weeks in advance, subject to manager approval. For sick leave, notify your manager as soon as possible.

## 4. Carryover
A maximum of 5 unused PTO days can be carried over to the next calendar year.
    `,
    effectiveDate: formatISO(new Date(2023, 6, 1)),
    createdAt: formatISO(new Date(2023, 5, 20)),
  },
];

let acknowledgments: Acknowledgment[] = [
    { id: 'a1', policyId: 'p2', userId: '2', acknowledgedAt: formatISO(new Date()) }
];

// In-memory database object
export const db = {
  users,
  policies,
  acknowledgments,
};
