import type { ProfileSettings } from './types';

/** Copy from `Settings Profile.dc.html`. Replace with your API response. */
export const profileFixture: ProfileSettings = {
  personal: {
    firstName: 'Rhea',
    lastName: 'Menon',
    email: 'rhea.menon@automitra.ai',
    emailVerified: true,
    role: 'Admin',
    initials: 'RM',
  },
  security: {
    passwordChangedAgo: '3 months ago',
    twoFactorEnabled: true,
  },
  company: {
    cin: 'U72900KA2021PTC145872',
    gstNumber: '29AAJCA9012K1ZP',
    gstVerified: true,
    gstCertificateUrl: 'https://files.automitra.ai/legal/gst-certificate.pdf',
  },
  branding: {
    companyName: 'Automitra Technologies Pvt Ltd',
    whatsappSenderNumber: '+91 80 4718 2200',
    whatsappStatus: 'Approved',
    logoInitial: 'A',
    brandColor: '#171717',
  },
};
