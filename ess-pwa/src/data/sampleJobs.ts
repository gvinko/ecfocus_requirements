export interface PreloadedJob {
  simproJobId: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  jobType: 'replacement' | 'new';
  needsReclaim: boolean;
  activityCode: string;
  installedUnit: {
    brand: string;
    model: string;
    heatingKw: string;
  };
}

// Fictional demo job only. Never put real customer details in this file: the repo is public.
export const SAMPLE_JOBS: PreloadedJob[] = [
  {
    simproJobId: 'DEMO-0001',
    customerName: 'Sample Customer',
    email: 'customer@example.com',
    phone: '0400000000',
    address: '1 Example Street, Sampletown, NSW 2000',
    jobType: 'replacement',
    needsReclaim: true,
    activityCode: 'HEER-HVAC 1-D16',
    installedUnit: {
      brand: 'Fujitsu',
      model: 'AOTH72KRTA / ARTH72KHTA',
      heatingKw: '7.2'
    }
  }
];
