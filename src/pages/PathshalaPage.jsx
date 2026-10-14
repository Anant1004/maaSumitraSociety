import React from 'react';
import PathshalaHero from '../components/pathshala/PathshalaHero';
import PathshalaMission from '../components/pathshala/PathshalaMission';
import PathshalaFeatures from '../components/pathshala/PathshalaFeatures';
import PathshalaEnrollment from '../components/pathshala/PathshalaEnrollment';
import PathshalaGallery from '../components/pathshala/PathshalaGallery';
import PathshalaContact from '../components/pathshala/PathshalaContact';

export default function PathshalaPage({ onOpenApplyModal }) {
  return (
    <div className="space-y-0 bg-white">
      {/* 1. Hero Banner with Digital Classrooms & Welfare Mission */}
      <PathshalaHero onOpenApplyModal={onOpenApplyModal} />

      {/* 2. Sacred Mission & Coordinator Welcome */}
      <PathshalaMission />

      {/* 3. Primary & Digital Learning Modules */}
      <PathshalaFeatures onOpenApplyModal={onOpenApplyModal} />

      {/* 4. Free Enrollment & Community Support */}
      <PathshalaEnrollment onOpenApplyModal={onOpenApplyModal} />

      {/* 5. Dedicated Pathshala Moments & Welfare Gallery */}
      <PathshalaGallery />

      {/* 6. Dedicated Pathshala Contact, Center Desk & Inquiry */}
      <PathshalaContact onOpenApplyModal={onOpenApplyModal} />
    </div>
  );
}

