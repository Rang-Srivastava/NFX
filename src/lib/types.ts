export interface User {
  id: string;
  email: string;
  role: 'HR' | 'Employee';
  name: string;
  lastLogin?: string;
}

export interface Policy {
  id: string;
  title: string;
  version: string;
  description: string;
  content: string;
  effectiveDate: string; 
  createdAt: string;
}

export interface Acknowledgment {
  id: string;
  policyId: string;
  userId: string;
  acknowledgedAt: string;
}
