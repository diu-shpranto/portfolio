import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { Project } from './Projects';

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  // Portal to document.body: the modal must escape <main>'s stacking context
  // (main has zIndex 1, the fixed nav has z-50) so it paints above the nav
  // and backdrop clicks reach it everywhere.
  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
      style={{ background: 'rgba(5, 5, 16, 0.85)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      {/* The outer card does NOT scroll: the header row (with the X button)
          sits above the scrollable content, so the button stays pinned at the
          top-right at every scroll position and never overlaps the photo. */}
      <div
        className="glass-card w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
        style={{ position: 'relative' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end px-6 pt-4 pb-3 flex-shrink-0">
          <button
            onClick={onClose}
            aria-label="Close details"
            className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              border: '1px solid rgba(255,255,255,0.35)',
              color: '#ffffff',
              background: '#0a0a1e',
              boxShadow: '0 2px 12px rgba(0,0,0,0.5)',
              fontSize: '18px',
            }}
          >
            <i className="fas fa-times" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 pb-6 space-y-5 flex-1 min-h-0">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="w-full aspect-video object-cover object-top rounded-xl"
          style={{ border: '1px solid rgba(255,255,255,0.1)' }}
        />

        <div>
          <span className="text-xs font-bold tracking-widest block mb-1" style={{ color: project.accent }}>
            {project.number}
          </span>
          <h3 className="text-xl font-bold">{project.title}</h3>
        </div>

        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {project.details}
        </p>

        <div>
          <h4 className="text-sm font-bold mb-3">Key features</h4>
          <ul className="space-y-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <span style={{ color: project.accent }}>✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full"
              style={{
                background: `${project.accent}0a`,
                border: `1px solid ${project.accent}22`,
                color: project.accent,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <i className="fas fa-external-link-alt" /> Live Demo
          </a>
          {project.links.code && (
            <a href={project.links.code} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <i className="fab fa-github" /> Source Code
            </a>
          )}
        </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
