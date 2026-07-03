import fs from 'fs';

const rawData = JSON.parse(fs.readFileSync('scraped_media.json', 'utf8'));
const allMedia = Array.from(new Set(rawData.media)); // Ensure unique

// Filter helper
const isImage = (url) => /\.(jpg|jpeg|png|webp|gif)$/i.test(url) && !url.includes('-320x240') && !url.includes('-150x150') && !url.includes('-300x200');

// Extract categories
const studentWorksUrls = allMedia.filter(u => u.includes('student_work') && isImage(u));
const galleryUrls = allMedia.filter(u => (u.includes('DSC') || u.includes('MS') || u.includes('IMG')) && !u.includes('student_work') && isImage(u));
const videoUrls = allMedia.filter(u => u.endsWith('.mp4'));
const partnerUrls = allMedia.filter(u => u.includes('partner_logo'));

const teamNames = ['Tom-Thiagarajan', 'Dharshan', 'Chandru', 'Maheshwarun', 'Arun-V-R', 'Diwakar', 'Arvind-Karthik', 'Murlee', 'Sathish', 'K-Balaji', 'Vishal-Srinivasan', 'Rahul-Vidyasagar', 'Lisa-Charles', 'Baskar', 'Karthik-pandiyan', 'Ananthakrishnan-1', 'Ritesh', 'karthik.jpg', 'ks.png'];
const teamUrls = allMedia.filter(u => teamNames.some(name => u.includes(name)));

const bannerUrls = allMedia.filter(u => u.includes('banner') || u.includes('KAPA-Summer'));
const otherUrls = allMedia.filter(u => !studentWorksUrls.includes(u) && !galleryUrls.includes(u) && !videoUrls.includes(u) && !partnerUrls.includes(u) && !teamUrls.includes(u) && !bannerUrls.includes(u) && !u.startsWith('data:'));

// Generate studentWorks.ts
const studentWorksContent = `import type { StudentWork } from '@/types';

export const studentWorks: StudentWork[] = [
${studentWorksUrls.map((url, i) => `  {
    id: 'sw-${i + 1}',
    frameNumber: '${String(i + 1).padStart(2, '0')}',
    image: {
      url: '${url}',
      alt: 'KAPA Student Work ${i + 1}',
    },
  },`).join('\n')}
];
`;
fs.writeFileSync('src/data/studentWorks.ts', studentWorksContent);

// Generate gallery.ts
const galleryContent = `import type { GalleryItem } from '@/types';

export const galleryItems: GalleryItem[] = [
${galleryUrls.map((url, i) => `  {
    id: 'gallery-${i + 1}',
    frameNumber: '${String(i + 1).padStart(2, '0')}',
    image: {
      url: '${url}',
      alt: 'KAPA Gallery Image ${i + 1}',
    },
  },`).join('\n')}
];

// Curated hero gallery items (higher-confidence URLs from KAPA assets)
export const heroGalleryItems: GalleryItem[] = [
  {
    id: 'hero-1',
    frameNumber: '01',
    image: {
      url: 'https://assets.kapa.co.in/wp-custom/img/ico/img1.jpg',
      alt: 'KAPA — K\\'s Academy of Photographic Arts',
    },
  },
  {
    id: 'hero-2',
    frameNumber: '02',
    image: {
      url: 'https://assets.kapa.co.in/wp-custom/img/ico/img2.jpg',
      alt: 'KAPA — Photography and Videography',
    },
  },
  {
    id: 'hero-3',
    frameNumber: '03',
    image: {
      url: 'https://assets.kapa.co.in/wp-custom/img/ico/img3.jpg',
      alt: 'KAPA — Creative Visual Arts',
    },
  },
  {
    id: 'hero-4',
    frameNumber: '04',
    image: {
      url: 'https://assets.kapa.co.in/wp-custom/img/ico/img4.jpg',
      alt: 'KAPA — Professional Photography',
    },
  },
];
`;
fs.writeFileSync('src/data/gallery.ts', galleryContent);

// Generate mediaInventory.ts
const mediaInventoryContent = `
export const mediaInventory = {
  videos: [
${videoUrls.map(url => `    '${url}',`).join('\n')}
  ],
  partners: [
${partnerUrls.map(url => `    '${url}',`).join('\n')}
  ],
  team: [
${teamUrls.map(url => `    '${url}',`).join('\n')}
  ],
  banners: [
${bannerUrls.map(url => `    '${url}',`).join('\n')}
  ],
  otherImages: [
${otherUrls.filter(u => isImage(u)).map(url => `    '${url}',`).join('\n')}
  ]
};
`;
fs.writeFileSync('src/data/mediaInventory.ts', mediaInventoryContent);

console.log('Successfully generated data files!');
console.log('Student Works:', studentWorksUrls.length);
console.log('Gallery Images:', galleryUrls.length);
console.log('Videos:', videoUrls.length);
console.log('Partners:', partnerUrls.length);
console.log('Team Members:', teamUrls.length);
console.log('Banners:', bannerUrls.length);
console.log('Other Images:', otherUrls.filter(u => isImage(u)).length);
