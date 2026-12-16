'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Users, TrendingUp } from 'lucide-react';

interface VideoItem {
  id: string;
  label: string;
  title: string;
  description: string;
  driveFileId: string;
  badgeColor: string;
  icon: React.ReactNode;
}

const VIDEOS: VideoItem[] = [
  {
    id: 'customer',
    label: 'For Customers',
    title: 'See How JurisFlow Works',
    description:
      'Watch how HR and legal teams generate compliant, localized employment contracts in minutes.',
    driveFileId: '1fkHC5-XVVyXrJafJV1ksoSPV-SN1nMWT',
    badgeColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    icon: <Users className="w-4 h-4" />,
  },
  {
    id: 'investor',
    label: 'For Investors',
    title: 'The JurisFlow Vision & Opportunity',
    description:
      'Learn how we are automating global employment compliance for distributed teams.',
    driveFileId: '1NyxecerTb0m8aJN28haf7_WYT5njKKrw',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    icon: <TrendingUp className="w-4 h-4" />,
  },
];

export default function VideoShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="videos"
      className="mt-24 pt-12 border-t border-slate-800/80"
    >
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-sky-400 border border-slate-700 mb-3">
          Product &amp; Pitch Walkthroughs
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Built for Teams. Backed for Scale.
        </h2>
        <p className="mt-3 text-slate-400 text-sm sm:text-base">
          Explore our walkthroughs tailored for customers and investors.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {VIDEOS.map((video) => (
          <div
            key={video.id}
            className="bg-slate-800/60 backdrop-blur border border-slate-700/60 rounded-2xl overflow-hidden shadow-xl flex flex-col"
          >
            <div className="p-6 pb-4">
              <span
                className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${video.badgeColor} mb-3`}
              >
                {video.icon}
                <span>{video.label}</span>
              </span>
              <h3 className="text-xl font-bold text-white">{video.title}</h3>
              <p className="text-sm text-slate-400 mt-1">{video.description}</p>
            </div>

            <div className="relative w-full aspect-video bg-slate-950 border-t border-slate-700/60">
              {isVisible ? (
                <iframe
                  src={`https://drive.google.com/file/d/${video.driveFileId}/preview`}
                  title={video.title}
                  className="w-full h-full"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500 text-sm">
                  Scroll into view to load video...
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
