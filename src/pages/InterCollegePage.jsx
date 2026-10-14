import React from 'react';
import InterHero from '../components/inter-college/InterHero';
import InterAbout from '../components/inter-college/InterAbout';
import InterStreams from '../components/inter-college/InterStreams';
import InterFacilities from '../components/inter-college/InterFacilities';
import InterAdmissions from '../components/inter-college/InterAdmissions';
import InterGallery from '../components/inter-college/InterGallery';
import InterContact from '../components/inter-college/InterContact';

export default function InterCollegePage({ onOpenApplyModal }) {
  return (
    <div className="space-y-0 bg-white">
      {/* 1. Hero Banner with JAC Accreditation & Slider */}
      <InterHero onOpenApplyModal={onOpenApplyModal} />

      {/* 2. Principal Welcome Message & About */}
      <InterAbout />

      {/* 3. Intermediate Streams (I.Sc., I.Com., I.A.) */}
      <InterStreams onOpenApplyModal={onOpenApplyModal} />

      {/* 4. Campus Infrastructure & Facilities */}
      <InterFacilities />

      {/* 5. Admissions 2026-27 Procedure */}
      <InterAdmissions onOpenApplyModal={onOpenApplyModal} />

      {/* 6. Dedicated Chhotanagpur Inter College Gallery */}
      <InterGallery />

      {/* 7. Dedicated Chhotanagpur Inter College Contact & Inquiry */}
      <InterContact onOpenApplyModal={onOpenApplyModal} />
    </div>
  );
}

