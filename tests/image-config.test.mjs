import assert from 'node:assert/strict';
import {IMAGE_CONFIG,canOptimizeImage,nextImageAttempt} from '../lib/image-config.ts';

for(const src of ['/assets/service.jpg','/documents/portfolio-v3/page-01.webp','https://aim.runasp.net/uploads/photo.jpg','https://images.pexels.com/photos/123/photo.jpeg?auto=compress&w=1500'])assert.equal(canOptimizeImage(src),true,src);
for(const src of ['//elsewhere.test/photo.jpg','https://aim.runasp.net/private/photo.jpg','https://aim.runasp.net/uploads/photo.jpg?token=private','http://aim.runasp.net/uploads/photo.jpg','https://aim.runasp.net:444/uploads/photo.jpg','https://elsewhere.test/photo.jpg','data:image/svg+xml,<svg/>'])assert.equal(canOptimizeImage(src),false,src);
assert.equal(nextImageAttempt('optimized','https://la-construction.online/_next/image?url=%2Fphoto.jpg&w=768&q=82'),'original');
assert.equal(nextImageAttempt('original','https://aim.runasp.net/uploads/photo.jpg'),'fallback');
assert.equal(nextImageAttempt('optimized','https://elsewhere.test/photo.jpg'),'fallback');
assert.equal(nextImageAttempt('fallback',IMAGE_CONFIG.fallbackSrc),'fallback');
for(const src of [IMAGE_CONFIG.fallbackSrc,IMAGE_CONFIG.brandFallbackSrc]){
 assert(src.startsWith('data:image/svg+xml;'));
 const svg=decodeURIComponent(src.split(',').slice(1).join(','));
 assert(svg.includes('<svg'));
 assert(svg.includes('</svg>'));
 assert(!svg.includes('<image'));
 assert(!svg.includes('http://')||svg.includes('xmlns="http://www.w3.org/2000/svg"'));
}
assert(IMAGE_CONFIG.qualities.includes(IMAGE_CONFIG.quality));
assert(IMAGE_CONFIG.qualities.includes(IMAGE_CONFIG.previewQuality));
console.log('PASS: bounded image recovery, embedded fallbacks, quality allowlist and trusted optimization URLs.');
