import React from 'react';

// Import your images
import img1 from './assets/imgmarque/img (18).webp';
import img2 from './assets/img/img-2.png';
import img3 from './assets/img/img-3.png';
import img4 from './assets/imgmarque/img  (1).webp';
import img5 from './assets/img/img-5.png';
import img6 from './assets/img/img-6.png';
import demo1 from './assets/img/demo-1.png';
import demo2 from './assets/imgmarque/img (19).webp'
import demo3 from './assets/img/demo-3.png';
import demo4 from './assets/imgmarque/img (14).webp';

const ImageGalleryMarquee = () => {
  const normalImages = [img1, img2, img3, img4, img5, img6];
  const demoImages = [demo1, demo2, demo3, demo4];

  // Inline styles for animations
  const marqueeStyles = `
    @keyframes marquee-rtl {
      0% { transform: translateX(0); }
      100% { transform: translateX(-33.33%); }
    }
    
    @keyframes marquee-ltr {
      0% { transform: translateX(-53.33%); }
      100% { transform: translateX(0); }
    }
    
    .animate-marquee-rtl {
      animation: marquee-rtl 5s linear infinite;
    }
    
    .animate-marquee-ltr {
      animation: marquee-ltr 5s linear infinite;
    }

    /* Optional: Pause on hover */
    .marquee-container:hover .animate-marquee-rtl,
    .marquee-container:hover .animate-marquee-ltr {
      animation-play-state: paused;
    }
  `;

  return (
    <>
      <style>{marqueeStyles}</style>
      <section className="pb-10 overflow-hidden">
        {/* Normal Images Marquee - Right to Left */}
        <div className="relative mb-8 overflow-hidden marquee-container">
          <div className="flex animate-marquee-rtl">
            {[...Array(3)].map((_, setIndex) => (
              <div key={setIndex} className="flex flex-shrink-0">
                {normalImages.map((img, imgIndex) => (
                  <img loading="lazy" 
                    key={`${setIndex}-${imgIndex}`}
                    src={img}
                    alt={`Gallery ${imgIndex + 1}`}
                    className="h-[200px] w-auto px-2"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Demo Images Marquee - Left to Right */}
        <div className="relative overflow-hidden marquee-container">
          <div className="flex animate-marquee-ltr">
            {[...Array(3)].map((_, setIndex) => (
              <div key={setIndex} className="flex flex-shrink-0">
                {demoImages.map((img, imgIndex) => (
                  <img loading="lazy" 
                    key={`${setIndex}-${imgIndex}`}
                    src={img}
                    alt={`Demo ${imgIndex + 1}`}
                    className="h-[200px] w-auto px-2"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ImageGalleryMarquee;