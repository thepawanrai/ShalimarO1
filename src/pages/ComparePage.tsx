import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Plus, Scale, Trash2, X } from 'lucide-react';
import { RESIDENTIAL_PROJECTS } from '../shared/projectsData.ts';
import { useComparison } from '../components/ComparisonContext.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { SeoHead } from '../components/SeoHead.tsx';

interface ComparePageProps {
  onEnquireProjects: (projectNames: string) => void;
}

export function ComparePage({ onEnquireProjects }: ComparePageProps) {
  const { selectedProjects, toggleCompare, removeCompare, clearCompare } =
    useComparison();

  const availableToAdd = RESIDENTIAL_PROJECTS.filter(
    (p) => !selectedProjects.some((s) => s.slug === p.slug)
  );

  const handleEnquireSelected = () => {
    const names = selectedProjects.map((p) => p.name).join(', ');
    onEnquireProjects(`Comparison Enquiry: ${names}`);
  };

  const rows: Array<{
    label: string;
    render: (p: (typeof RESIDENTIAL_PROJECTS)[number]) => string;
    mono?: boolean;
  }> = [
    { label: 'Configuration', render: (p) => p.configuration },
    { label: 'Project Category', render: (p) => p.category },
    { label: 'Published Status', render: (p) => p.publishedStatus },
    { label: 'Number of Towers', render: (p) => p.towers || 'Not available' },
    { label: 'Number of Units', render: (p) => p.units || 'Not available' },
    { label: 'Number of Floors', render: (p) => p.floors || 'Not available' },
    {
      label: 'Published Amenities / Features',
      render: (p) => `${p.amenities.length} listed features`,
    },
    { label: 'RERA Registration', render: (p) => p.reraNumber, mono: true },
  ];

  return (
    <main className="py-12 lg:py-20 bg-[#FAF8F3] min-h-[75vh]">
      <SeoHead
        title="Compare Residential Projects | Shalimar OneWorld Lucknow"
        description="Compare up to three residential projects in Shalimar OneWorld, Lucknow side by side across configuration, RERA registration, towers, units, and published amenities."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Compare Projects', path: '/compare' },
        ]}
      />

      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Link
          to="/#residential"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#766842] hover:text-[#9E7D24]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Master Community Directory</span>
        </Link>

        <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5DEC9]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#766842]">
              Side-by-Side Residential Comparison
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
              Compare Shalimar OneWorld Residences
            </h1>
            <p className="mt-2 text-sm text-[#555960] max-w-2xl">
              Compare up to three residential projects using published developer data. Fields not published on official project pages are clearly marked &ldquo;Not available&rdquo;. Commercial projects are showcased separately.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {selectedProjects.length < 3 && (
              <div className="flex items-center gap-2">
                <label htmlFor="add-compare-select" className="sr-only">
                  Add residential project to comparison
                </label>
                <select
                  id="add-compare-select"
                  value=""
                  onChange={(e) => {
                    const found = RESIDENTIAL_PROJECTS.find(
                      (p) => p.slug === e.target.value
                    );
                    if (found) toggleCompare(found);
                  }}
                  className="rounded-full border border-[#E5DEC9] bg-white px-4 py-2 text-xs font-medium text-[#2C2E35] focus:border-[#BB9632] focus:outline-none"
                >
                  <option value="">+ Add residential project ({selectedProjects.length}/3)</option>
                  {availableToAdd.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {selectedProjects.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={clearCompare}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#555960] hover:text-[#2C2E35] bg-white border border-[#E5DEC9] rounded-full"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear All</span>
                </button>
                <button
                  type="button"
                  onClick={handleEnquireSelected}
                  className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors"
                >
                  <span>Enquire About Selected</span>
                </button>
              </>
            )}
          </div>
        </div>

        {selectedProjects.length === 0 ? (
          <div className="mt-12 bg-white border border-[#E5DEC9] rounded-2xl p-10 text-center max-w-xl mx-auto">
            <Scale className="w-9 h-9 text-[#BB9632] mx-auto mb-3" strokeWidth={1.5} />
            <h2 className="font-serif text-2xl font-medium text-[#2C2E35]">
              No residential projects selected yet
            </h2>
            <p className="mt-2 text-sm text-[#555960]">
              Use the selector above or click &ldquo;Compare&rdquo; on any residential project card to evaluate up to three developments side by side.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {RESIDENTIAL_PROJECTS.slice(0, 3).map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => toggleCompare(p)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2C2E35] bg-[#F6F2E7] hover:bg-[#E5DEC9]/70 border border-[#E5DEC9] rounded-full transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-[#BB9632]" aria-hidden="true" />
                  <span>{p.name.replace('Shalimar ', '')}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Desktop Comparison Matrix */}
            <div className="mt-10 hidden md:block bg-white border border-[#E5DEC9] rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5DEC9]">
                      <th className="w-56 p-5 align-top bg-[#F6F2E7] text-xs font-semibold uppercase tracking-wider text-[#555960]">
                        Comparison Criteria
                      </th>
                      {selectedProjects.map((project) => (
                        <th key={project.slug} className="p-5 align-top min-w-[240px] border-l border-[#E5DEC9]">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/projects/${project.slug}`}
                              className="font-serif text-lg font-medium text-[#2C2E35] hover:text-[#766842]"
                            >
                              {project.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeCompare(project.slug)}
                              className="p-1 text-[#555960] hover:text-[#2C2E35] rounded-full"
                              aria-label={`Remove ${project.name}`}
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="mt-3 relative aspect-[16/10] rounded-xl overflow-hidden bg-[#FAF8F3] border border-[#E5DEC9]">
                            <ResilientImage
                              src={project.cardImage}
                              alt={project.name}
                            />
                            {project.logoImage && (
                              <div className="absolute top-2.5 left-2.5 bg-white border border-[#E5DEC9] rounded-lg px-2 py-1 shadow-sm h-8 max-w-[96px] flex items-center justify-center">
                                <img
                                  src={project.logoImage}
                                  alt=""
                                  aria-hidden="true"
                                  className="max-h-full max-w-full object-contain"
                                />
                              </div>
                            )}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5DEC9] text-sm">
                    {rows.map((row) => (
                      <tr key={row.label}>
                        <th className="p-4 px-5 bg-[#F6F2E7]/60 text-xs font-medium text-[#555960]">
                          {row.label}
                        </th>
                        {selectedProjects.map((project) => {
                          const value = row.render(project);
                          const isMissing = value === 'Not available';
                          return (
                            <td
                              key={`${row.label}-${project.slug}`}
                              className={`p-4 px-5 border-l border-[#E5DEC9] tabular-nums ${
                                row.mono ? 'font-mono text-xs text-[#2C2E35]' : ''
                              } ${isMissing ? 'text-[#555960]/75 italic' : 'text-[#2C2E35]'}`}
                            >
                              {value}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                    <tr>
                      <th className="p-4 px-5 bg-[#F6F2E7]/60 text-xs font-medium text-[#555960]">
                        Actions
                      </th>
                      {selectedProjects.map((project) => (
                        <td
                          key={`actions-${project.slug}`}
                          className="p-4 px-5 border-l border-[#E5DEC9]"
                        >
                          <div className="flex flex-wrap gap-2">
                            <Link
                              to={`/projects/${project.slug}`}
                              className="inline-flex items-center gap-1 px-4 py-1.5 text-xs font-semibold text-[#2C2E35] bg-[#F6F2E7] hover:bg-[#E5DEC9]/70 border border-[#E5DEC9] rounded-full"
                            >
                              <span>View Details</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => onEnquireProjects(project.name)}
                              className="px-4 py-1.5 text-xs font-semibold text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full"
                            >
                              Enquire
                            </button>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Stacked Comparison Cards */}
            <div className="mt-8 md:hidden space-y-6">
              {selectedProjects.map((project) => (
                <article
                  key={project.slug}
                  className="bg-white border border-[#E5DEC9] rounded-2xl overflow-hidden"
                >
                  <div className="aspect-[16/10] bg-[#FAF8F3] relative">
                    <ResilientImage src={project.cardImage} alt={project.name} />
                    {project.logoImage && (
                      <div className="absolute top-3 left-3 bg-white border border-[#E5DEC9] rounded-lg px-2 py-1 shadow-sm h-8 max-w-[96px] flex items-center justify-center">
                        <img
                          src={project.logoImage}
                          alt=""
                          aria-hidden="true"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => removeCompare(project.slug)}
                      className="absolute top-3 right-3 bg-white/95 text-[#2C2E35] p-1.5 rounded-full shadow"
                      aria-label={`Remove ${project.name}`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-5">
                    <h2 className="font-serif text-xl font-medium text-[#2C2E35]">
                      {project.name}
                    </h2>
                    <dl className="mt-4 divide-y divide-[#E5DEC9] text-xs">
                      {rows.map((row) => (
                        <div
                          key={row.label}
                          className="py-2.5 flex justify-between gap-4"
                        >
                          <dt className="text-[#555960]">{row.label}</dt>
                          <dd
                            className={`text-right tabular-nums ${
                              row.mono ? 'font-mono text-[#2C2E35]' : 'font-medium text-[#2C2E35]'
                            }`}
                          >
                            {row.render(project)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-4 flex gap-2.5">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="flex-1 text-center py-2.5 text-xs font-semibold text-[#2C2E35] bg-[#F6F2E7] border border-[#E5DEC9] rounded-full"
                      >
                        View Details
                      </Link>
                      <button
                        type="button"
                        onClick={() => onEnquireProjects(project.name)}
                        className="flex-1 py-2.5 text-xs font-semibold text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
