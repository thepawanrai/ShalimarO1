import { PropertyFinder } from '../components/PropertyFinder.tsx';
import { SeoHead } from '../components/SeoHead.tsx';

export function FinderPage() {
  return (
    <main className="bg-[#FAF8F3] min-h-[75vh]">
      <SeoHead
        title="Property Finder | Shalimar OneWorld Lucknow"
        description="Use our guided Master Property Finder to explore matching residential apartments, luxury villas, and commercial opportunities at Shalimar OneWorld, Lucknow."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Property Finder', path: '/finder' },
        ]}
      />
      <PropertyFinder />
    </main>
  );
}
