export const CLOUD_NAME = 'bkucl5c2';

export const PUBLIC_IDS = {
  heroVideo: 'hero',
  showreelVideo: 'hero',
  innovationGif: '',
  dashboardMockup: 'dashboard_mockup'
};

const LOCAL_SRC = {
  heroVideo: '/hero.mp4',
  showreelVideo: '/hero.mp4',
  innovationGif: '/gif.gif',
  dashboardMockup: '/dashboard_mockup.png'
};

function cloudUrl(resourceType, publicId, width, extra = []) {
  const parts = ['f_auto', 'q_auto', ...extra];
  if (width) parts.push(`w_${width}`);
  return `https://res.cloudinary.com/${CLOUD_NAME}/${resourceType}/upload/${parts.join(',')}/${publicId}`;
}

export function buildVideoUrl(slot, width, { noAudio = false } = {}) {
  const id = PUBLIC_IDS[slot];
  if (!id) return LOCAL_SRC[slot];
  return cloudUrl('video', id, width, noAudio ? ['ac_none'] : []);
}

export function buildImageUrl(slot, width) {
  const id = PUBLIC_IDS[slot];
  if (!id) return LOCAL_SRC[slot];
  return cloudUrl('image', id, width);
}

export function buildPosterUrl(slot, width) {
  const id = PUBLIC_IDS[slot];
  if (!id) return undefined;
  const transforms = width ? `so_0,f_auto,q_auto,w_${width}` : 'so_0,f_auto,q_auto';
  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${transforms}/${id}.jpg`;
}
