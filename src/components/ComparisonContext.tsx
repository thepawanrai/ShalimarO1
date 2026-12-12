import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { RESIDENTIAL_PROJECTS } from '../shared/projectsData.ts';
import type { ProjectRecord } from '../shared/types.ts';
import { trackEvent } from '../utils/analytics.ts';

interface ComparisonContextValue {
  selectedSlugs: string[];
  selectedProjects: ProjectRecord[];
  notice: string | null;
  clearNotice: () => void;
  toggleCompare: (project: ProjectRecord) => void;
  removeCompare: (slug: string) => void;
  clearCompare: () => void;
  isSelected: (slug: string) => boolean;
}

const ComparisonContext = createContext<ComparisonContextValue | null>(null);

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [notice, setNotice] = useState<string | null>(null);

  const selectedProjects = useMemo(
    () =>
      selectedSlugs
        .map((s) => RESIDENTIAL_PROJECTS.find((p) => p.slug === s))
        .filter((p): p is ProjectRecord => Boolean(p)),
    [selectedSlugs]
  );

  const toggleCompare = (project: ProjectRecord) => {
    setNotice(null);
    if (project.category === 'Commercial') {
      setNotice('Residential comparison supports residential developments only.');
      return;
    }

    setSelectedSlugs((prev) => {
      if (prev.includes(project.slug)) {
        return prev.filter((s) => s !== project.slug);
      }
      if (prev.length >= 3) {
        setNotice('You can compare up to 3 residential projects at a time.');
        return prev;
      }
      if (prev.length === 0) {
        trackEvent('project_comparison_started', {
          project_name: project.name,
        });
      }
      return [...prev, project.slug];
    });
  };

  const removeCompare = (slug: string) => {
    setNotice(null);
    setSelectedSlugs((prev) => prev.filter((s) => s !== slug));
  };

  const clearCompare = () => {
    setNotice(null);
    setSelectedSlugs([]);
  };

  const isSelected = (slug: string) => selectedSlugs.includes(slug);

  return (
    <ComparisonContext.Provider
      value={{
        selectedSlugs,
        selectedProjects,
        notice,
        clearNotice: () => setNotice(null),
        toggleCompare,
        removeCompare,
        clearCompare,
        isSelected,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison() {
  const ctx = useContext(ComparisonContext);
  if (!ctx) {
    throw new Error('useComparison must be used within ComparisonProvider');
  }
  return ctx;
}
