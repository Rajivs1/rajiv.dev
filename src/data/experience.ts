import type { CloudLabTopic, ExperienceItem } from '../types/portfolio';

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'pc-solutions',
    company: 'PC Solutions Pvt. Ltd.',
    position: 'Cloud Infrastructure Engineer',
    location: 'New Delhi, India',
    clientProject: 'Emaar India, Gurugram',
    responsibilities: [
      'Microsoft 365 administration',
      'Tenant migration and demerger activities',
      'Microsoft Entra ID',
      'Active Directory',
      'Azure AD Connect',
      'Microsoft Entra Cloud Sync',
      'OneDrive migration',
      'Device migration',
      'Enterprise IT infrastructure support',
      'Windows Server administration',
      'Hyper-V and VMware exploration',
    ],
  },
];

export const CLOUD_LAB_TOPICS: CloudLabTopic[] = [
  {
    id: 'ad-dc',
    title: 'Windows Server & Active Directory',
    category: 'Identity & Directory',
    summary:
      'Hands-on lab setup of Windows Server, Active Directory Domain Services, primary Domain Controller, Additional Domain Controller, and workstation domain joining.',
    concepts: [
      'Windows Server installation',
      'Active Directory configuration',
      'Domain Controller setup',
      'Additional Domain Controller',
      'Domain joining',
    ],
  },
  {
    id: 'entra-sync',
    title: 'Microsoft Entra ID & Hybrid Sync',
    category: 'Hybrid Sync',
    summary:
      'Practical identity synchronization labs connecting on-premises Active Directory with Microsoft Entra ID using Azure AD Connect and Cloud Sync.',
    concepts: [
      'Microsoft Entra ID synchronization',
      'Azure AD Connect',
      'Cloud Sync',
      'Hard Match scenarios',
      'Immutable ID',
    ],
  },
  {
    id: 'hyperv-s2d',
    title: 'Hyper-V & Storage Spaces Direct',
    category: 'Virtualization & Storage',
    summary:
      'Exploration of virtualization hosts, clustered compute, Storage Spaces Direct (S2D), and Cluster Shared Volumes in lab environments.',
    concepts: [
      'Hyper-V virtualization',
      'Storage Spaces Direct',
      'Cluster Shared Volumes',
    ],
  },
];
