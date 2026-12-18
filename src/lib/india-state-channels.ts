import { Group } from './types';

export interface IndiaRegionChannelEntry {
  order: number;
  kind: 'state' | 'ut';
  regionName: string;
  capital: string;
  stateFilterValue: string;
  language: string;
  channels: Array<{
    label: string;
    slug: string;
    inviteUrl: string;
  }>;
}

export const INDIA_28_STATES_8_UTS_DIRECTORY: IndiaRegionChannelEntry[] = [
  // 28 STATES OF INDIA
  {
    order: 1,
    kind: 'state',
    regionName: 'Andhra Pradesh',
    capital: 'Amaravati',
    stateFilterValue: 'Andhra Pradesh',
    language: 'Telugu / English',
    channels: [
      {
        label: 'Andhra Pradesh – Amaravati',
        slug: 'india-andhra-pradesh-amaravati-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEXqlsJP20vYOGzYV37',
      },
    ],
  },
  {
    order: 2,
    kind: 'state',
    regionName: 'Arunachal Pradesh',
    capital: 'Itanagar',
    stateFilterValue: 'Arunachal Pradesh',
    language: 'English / Hindi',
    channels: [
      {
        label: 'Arunachal Pradesh – Itanagar',
        slug: 'india-arunachal-pradesh-itanagar-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEAhyIBA1f2TLfTwm0S',
      },
    ],
  },
  {
    order: 3,
    kind: 'state',
    regionName: 'Assam',
    capital: 'Dispur',
    stateFilterValue: 'Assam',
    language: 'Assamese / English',
    channels: [
      {
        label: 'Assam – Dispur',
        slug: 'india-assam-dispur-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEGnerBPzjeMmwsA313',
      },
    ],
  },
  {
    order: 4,
    kind: 'state',
    regionName: 'Bihar',
    capital: 'Patna',
    stateFilterValue: 'Bihar',
    language: 'Hindi / English',
    channels: [
      {
        label: 'Bihar – Patna',
        slug: 'india-bihar-patna-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029Vb9jOAODeOMyAALjHz1o',
      },
    ],
  },
  {
    order: 5,
    kind: 'state',
    regionName: 'Chhattisgarh',
    capital: 'Raipur',
    stateFilterValue: 'Chhattisgarh',
    language: 'Hindi / English',
    channels: [
      {
        label: 'Chhattisgarh – Raipur',
        slug: 'india-chhattisgarh-raipur-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029Vb9kHwzKWEKiQwke9E1L',
      },
    ],
  },
  {
    order: 6,
    kind: 'state',
    regionName: 'Goa',
    capital: 'Panaji',
    stateFilterValue: 'Goa',
    language: 'Konkani / English',
    channels: [
      {
        label: 'Goa – Panaji',
        slug: 'india-goa-panaji-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029Vb9GBma3WHTcFYvUfQ20',
      },
    ],
  },
  {
    order: 7,
    kind: 'state',
    regionName: 'Gujarat',
    capital: 'Gandhinagar',
    stateFilterValue: 'Gujarat',
    language: 'Gujarati / English',
    channels: [
      {
        label: 'Gujarat – Gandhinagar',
        slug: 'india-gujarat-gandhinagar-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbDmcejC6Zvnp2CqiM14',
      },
    ],
  },
  {
    order: 8,
    kind: 'state',
    regionName: 'Haryana',
    capital: 'Chandigarh',
    stateFilterValue: 'Haryana',
    language: 'Hindi / English',
    channels: [
      {
        label: 'Haryana – Chandigarh',
        slug: 'india-haryana-chandigarh-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbDwPzzI1rcnSirgRU0u',
      },
    ],
  },
  {
    order: 9,
    kind: 'state',
    regionName: 'Himachal Pradesh',
    capital: 'Shimla',
    stateFilterValue: 'Himachal Pradesh',
    language: 'Hindi / English',
    channels: [
      {
        label: 'Himachal Pradesh – Shimla',
        slug: 'india-himachal-pradesh-shimla-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029Vb9d0hoJZg40z64nwL0Y',
      },
    ],
  },
  {
    order: 10,
    kind: 'state',
    regionName: 'Jharkhand',
    capital: 'Ranchi',
    stateFilterValue: 'Jharkhand',
    language: 'Hindi / English',
    channels: [
      {
        label: 'Jharkhand – Ranchi',
        slug: 'india-jharkhand-ranchi-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEl2Vu1noz1uM6UKc1p',
      },
    ],
  },
  {
    order: 11,
    kind: 'state',
    regionName: 'Karnataka',
    capital: 'Bengaluru',
    stateFilterValue: 'Karnataka',
    language: 'Kannada / English',
    channels: [
      {
        label: 'Karnataka – Bengaluru',
        slug: 'india-karnataka-bengaluru-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbA3lEcJ93wNf9jhTM3I',
      },
    ],
  },
  {
    order: 12,
    kind: 'state',
    regionName: 'Kerala',
    capital: 'Thiruvananthapuram',
    stateFilterValue: 'Kerala',
    language: 'Malayalam / English',
    channels: [
      {
        label: 'Kerala – Thiruvananthapuram',
        slug: 'india-kerala-thiruvananthapuram-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEAJ0rLdQek5P03Ic1U',
      },
    ],
  },
  {
    order: 13,
    kind: 'state',
    regionName: 'Madhya Pradesh',
    capital: 'Bhopal',
    stateFilterValue: 'Madhya Pradesh',
    language: 'Hindi / English',
    channels: [
      {
        label: 'Madhya Pradesh – Bhopal',
        slug: 'india-madhya-pradesh-bhopal-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029Vb9yN3g2P59gYuf1pL17',
      },
    ],
  },
  {
    order: 14,
    kind: 'state',
    regionName: 'Maharashtra',
    capital: 'Mumbai',
    stateFilterValue: 'Maharashtra',
    language: 'Marathi / English',
    channels: [
      {
        label: 'Maharashtra – Mumbai',
        slug: 'india-maharashtra-mumbai-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029Vb9fQCBDDmFcE97ZK427',
      },
    ],
  },
  {
    order: 15,
    kind: 'state',
    regionName: 'Manipur',
    capital: 'Imphal',
    stateFilterValue: 'Manipur',
    language: 'English / Hindi',
    channels: [
      {
        label: 'Manipur – Imphal',
        slug: 'india-manipur-imphal-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbE30DCJZg3zMtVO7o3o',
      },
    ],
  },
  {
    order: 16,
    kind: 'state',
    regionName: 'Meghalaya',
    capital: 'Shillong',
    stateFilterValue: 'Meghalaya',
    language: 'English / Hindi',
    channels: [
      {
        label: 'Meghalaya – Shillong',
        slug: 'india-meghalaya-shillong-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEQcDqFsn0mS1s0Es3u',
      },
    ],
  },
  {
    order: 17,
    kind: 'state',
    regionName: 'Mizoram',
    capital: 'Aizawl',
    stateFilterValue: 'Mizoram',
    language: 'English / Hindi',
    channels: [
      {
        label: 'Mizoram – Aizawl',
        slug: 'india-mizoram-aizawl-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbDjs3DIiRopUVG6sN3G',
      },
    ],
  },
  {
    order: 18,
    kind: 'state',
    regionName: 'Nagaland',
    capital: 'Kohima',
    stateFilterValue: 'Nagaland',
    language: 'English / Hindi',
    channels: [
      {
        label: 'Nagaland – Kohima',
        slug: 'india-nagaland-kohima-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEbVpu8aKvAtvK6sK2D',
      },
    ],
  },
  {
    order: 19,
    kind: 'state',
    regionName: 'Odisha',
    capital: 'Bhubaneswar',
    stateFilterValue: 'Odisha',
    language: 'Odia / English',
    channels: [
      {
        label: 'Odisha – Bhubaneswar',
        slug: 'india-odisha-bhubaneswar-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029Vb9s6fJF6smyz25GSr1d',
      },
    ],
  },
  {
    order: 20,
    kind: 'state',
    regionName: 'Punjab',
    capital: 'Chandigarh',
    stateFilterValue: 'Punjab',
    language: 'Punjabi / English',
    channels: [
      {
        label: 'Punjab – Chandigarh',
        slug: 'india-punjab-chandigarh-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEHXn39Bb5wSKHC9V37',
      },
    ],
  },
  {
    order: 21,
    kind: 'state',
    regionName: 'Rajasthan',
    capital: 'Jaipur',
    stateFilterValue: 'Rajasthan',
    language: 'Hindi / English',
    channels: [
      {
        label: 'Rajasthan – Jaipur',
        slug: 'india-rajasthan-jaipur-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEcUIG11ulVrIcWze2Q',
      },
    ],
  },
  {
    order: 22,
    kind: 'state',
    regionName: 'Sikkim',
    capital: 'Gangtok',
    stateFilterValue: 'Sikkim',
    language: 'Nepali / English',
    channels: [
      {
        label: 'Sikkim – Gangtok',
        slug: 'india-sikkim-gangtok-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEhOGj7z4kcmdZqha3q',
      },
    ],
  },
  {
    order: 23,
    kind: 'state',
    regionName: 'Tamil Nadu',
    capital: 'Chennai',
    stateFilterValue: 'Tamil Nadu',
    language: 'Tamil / English',
    channels: [
      {
        label: 'Tamil Nadu – Chennai',
        slug: 'india-tamil-nadu-chennai-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEJWkEG3R3i4r0oqL03',
      },
    ],
  },
  {
    order: 24,
    kind: 'state',
    regionName: 'Telangana',
    capital: 'Hyderabad',
    stateFilterValue: 'Telangana',
    language: 'Telugu / English',
    channels: [
      {
        label: 'Telangana – Hyderabad',
        slug: 'india-telangana-hyderabad-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEkuSG2v1J0tVdCcs3S',
      },
    ],
  },
  {
    order: 25,
    kind: 'state',
    regionName: 'Tripura',
    capital: 'Agartala',
    stateFilterValue: 'Tripura',
    language: 'Bengali / English',
    channels: [
      {
        label: 'Tripura – Agartala',
        slug: 'india-tripura-agartala-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbDrRwy0wajk3o8Uld1z',
      },
    ],
  },
  {
    order: 26,
    kind: 'state',
    regionName: 'Uttar Pradesh',
    capital: 'Lucknow',
    stateFilterValue: 'Uttar Pradesh',
    language: 'Hindi / English',
    channels: [
      {
        label: 'Uttar Pradesh – Lucknow',
        slug: 'india-uttar-pradesh-lucknow-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEvsqEJZg46Nf1Glj1n',
      },
    ],
  },
  {
    order: 27,
    kind: 'state',
    regionName: 'Uttarakhand',
    capital: 'Dehradun',
    stateFilterValue: 'Uttarakhand',
    language: 'Hindi / English',
    channels: [
      {
        label: 'Uttarakhand – Dehradun',
        slug: 'india-uttarakhand-dehradun-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029VbEJ5eVKrWQpEy4DfC3s',
      },
    ],
  },
  {
    order: 28,
    kind: 'state',
    regionName: 'West Bengal',
    capital: 'Kolkata',
    stateFilterValue: 'West Bengal',
    language: 'Bengali / English',
    channels: [
      {
        label: 'West Bengal – Kolkata',
        slug: 'india-west-bengal-kolkata-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029Vb9OiB360eBb1YfOrO0J',
      },
    ],
  },

  // 8 UNION TERRITORIES OF INDIA
  {
    order: 29,
    kind: 'ut',
    regionName: 'Andaman and Nicobar Islands',
    capital: 'Sri Vijaya Puram',
    stateFilterValue: 'Andaman and Nicobar Islands',
    language: 'English / Hindi',
    channels: [],
  },
  {
    order: 30,
    kind: 'ut',
    regionName: 'Chandigarh',
    capital: 'Chandigarh',
    stateFilterValue: 'Chandigarh',
    language: 'Hindi / Punjabi / English',
    channels: [],
  },
  {
    order: 31,
    kind: 'ut',
    regionName: 'Dadra and Nagar Haveli and Daman and Diu',
    capital: 'Daman',
    stateFilterValue: 'Dadra and Nagar Haveli and Daman and Diu',
    language: 'Gujarati / Hindi',
    channels: [],
  },
  {
    order: 32,
    kind: 'ut',
    regionName: 'Delhi (NCT)',
    capital: 'New Delhi',
    stateFilterValue: 'Delhi',
    language: 'Hindi / English',
    channels: [
      {
        label: 'Delhi (NCT) – New Delhi (Channel 1)',
        slug: 'india-delhi-nct-new-delhi-whatsapp-channel-1',
        inviteUrl: 'https://whatsapp.com/channel/0029Vb92idQ002T05wUzje2H',
      },
      {
        label: 'Delhi (NCT) – New Delhi (Channel 2)',
        slug: 'india-delhi-nct-new-delhi-whatsapp-channel-2',
        inviteUrl: 'https://whatsapp.com/channel/0029Vb9ijGi4inoxvqsl2c1L',
      },
    ],
  },
  {
    order: 33,
    kind: 'ut',
    regionName: 'Jammu and Kashmir',
    capital: 'Srinagar (Summer), Jammu (Winter)',
    stateFilterValue: 'Jammu and Kashmir',
    language: 'Kashmiri / Urdu / Hindi',
    channels: [],
  },
  {
    order: 34,
    kind: 'ut',
    regionName: 'Ladakh',
    capital: 'Leh',
    stateFilterValue: 'Ladakh',
    language: 'Hindi / English',
    channels: [],
  },
  {
    order: 35,
    kind: 'ut',
    regionName: 'Lakshadweep',
    capital: 'Kavaratti',
    stateFilterValue: 'Lakshadweep',
    language: 'Malayalam / English',
    channels: [],
  },
  {
    order: 36,
    kind: 'ut',
    regionName: 'Puducherry',
    capital: 'Puducherry',
    stateFilterValue: 'Puducherry',
    language: 'Tamil / English',
    channels: [
      {
        label: 'Puducherry – Puducherry',
        slug: 'india-puducherry-whatsapp-channel',
        inviteUrl: 'https://whatsapp.com/channel/0029Vb9eXeRHgZWaZy2VAR0K',
      },
    ],
  },
];

let rankCounter = 0;

export const INDIA_STATE_WHATSAPP_GROUPS: Group[] = INDIA_28_STATES_8_UTS_DIRECTORY.flatMap((entry) =>
  entry.channels.map((ch) => {
    rankCounter += 1;
    return {
      id: `india-state-${String(rankCounter).padStart(3, '0')}`,
      name: `🇮🇳 ${ch.label} Official WhatsApp Channel`,
      slug: ch.slug,
      description: `Official JoinGroupLinks.in WhatsApp Channel for ${entry.regionName} (${entry.capital}). Join to receive local community updates, jobs, regional news, and verified links across ${entry.regionName}.`,
      platform: 'whatsapp',
      inviteUrl: ch.inviteUrl,
      country: 'India',
      countryCode: 'IN',
      state: entry.stateFilterValue,
      city: entry.capital,
      area: entry.kind === 'state' ? 'State Capital Hub' : 'Union Territory Hub',
      category: 'India State Channels',
      language: entry.language,
      memberCount: 2500 + (32 - rankCounter) * 50,
      status: 'approved',
      isVerified: true,
      isFeatured: true,
      priorityRank: rankCounter,
      lastChecked: '18 December 2026',
      reportsCount: 0,
      viewsCount: 55000 - rankCounter * 10,
      clicksCount: 12000 - rankCounter * 10,
      createdAt: '2026-12-18T06:00:00Z',
      updatedAt: '2026-12-18T06:00:00Z',
    };
  })
);
