import { useState } from "react";
import { Download, Filter, Search, BookOpen as BookOpenIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useListResources } from "@workspace/api-client-react";

const CATEGORIES = ["All", "Teaching Guide", "Policy Brief", "Assessment Tool", "Curriculum Framework", "Research Report", "Training Material"];
const LANGUAGES = ["All", "English", "French", "Arabic", "Swahili", "Portuguese"];
const COUNTRIES = ["All", "Kenya", "Uganda", "Tanzania", "Ethiopia", "Rwanda", "DRC", "Sudan", "South Sudan", "Chad", "Niger", "Somalia"];

export default function Resources() {
  const [category, setCategory] = useState("");
  const [language, setLanguage] = useState("");
  const [country, setCountry] = useState("");
  const [search, setSearch] = useState("");

  const { data: resources, isLoading } = useListResources({
    ...(category ? { category } : {}),
    ...(language ? { language } : {}),
    ...(country ? { country } : {}),
  });

  const filtered = (resources ?? []).filter(r =>
    !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-2">Resource Library</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          A curated collection of teaching guides, policy briefs, assessment tools and training materials for inclusive education across Africa.
        </p>
      </header>

      {/* Filters */}
      <section aria-labelledby="filters-heading" className="bg-card border rounded-xl p-4 md:p-6 mb-8">
        <h2 id="filters-heading" className="text-sm font-semibold text-muted-foreground flex items-center gap-2 mb-4">
          <Filter className="w-4 h-4" aria-hidden="true" /> Filter Resources
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="search-resources" className="block text-sm font-medium mb-1">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
              <input
                id="search-resources"
                type="search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search resources..."
                className="w-full pl-9 pr-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                data-testid="input-search-resources"
              />
            </div>
          </div>

          <div>
            <label htmlFor="filter-category" className="block text-sm font-medium mb-1">Category</label>
            <select
              id="filter-category"
              value={category}
              onChange={e => setCategory(e.target.value === "All" ? "" : e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              data-testid="select-filter-category"
            >
              {CATEGORIES.map(c => <option key={c} value={c === "All" ? "" : c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="filter-language" className="block text-sm font-medium mb-1">Language</label>
            <select
              id="filter-language"
              value={language}
              onChange={e => setLanguage(e.target.value === "All" ? "" : e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              data-testid="select-filter-language"
            >
              {LANGUAGES.map(l => <option key={l} value={l === "All" ? "" : l}>{l}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="filter-country" className="block text-sm font-medium mb-1">Country</label>
            <select
              id="filter-country"
              value={country}
              onChange={e => setCountry(e.target.value === "All" ? "" : e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              data-testid="select-filter-country"
            >
              {COUNTRIES.map(c => <option key={c} value={c === "All" ? "" : c}>{c}</option>)}
            </select>
          </div>
        </div>
      </section>

      {/* Results */}
      <section aria-labelledby="results-heading" aria-live="polite">
        <h2 id="results-heading" className="sr-only">Resource results</h2>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-72 rounded-xl" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground" role="status">
            <BookOpenIcon className="w-12 h-12 mx-auto mb-4 opacity-30" aria-hidden="true" />
            <p className="text-lg">No resources found matching your filters.</p>
            <button onClick={() => { setCategory(""); setLanguage(""); setCountry(""); setSearch(""); }} className="mt-4 text-primary hover:underline text-sm">Clear all filters</button>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-4" aria-live="polite">{filtered.length} resource{filtered.length !== 1 ? "s" : ""} found</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
              {filtered.map((resource) => (
                <article
                  key={resource.id}
                  className="bg-card border rounded-xl overflow-hidden hover:shadow-md transition-shadow flex flex-col"
                  role="listitem"
                  data-testid={`card-resource-${resource.id}`}
                >
                  {resource.thumbnailUrl ? (
                    <img src={resource.thumbnailUrl} alt="" className="w-full h-44 object-cover" aria-hidden="true" />
                  ) : (
                    <div className="w-full h-44 bg-muted flex items-center justify-center" aria-hidden="true">
                      <BookOpenIcon className="w-10 h-10 text-muted-foreground/30" />
                    </div>
                  )}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="secondary" className="text-xs">{resource.category}</Badge>
                      <Badge variant="outline" className="text-xs">{resource.language}</Badge>
                    </div>
                    <h3 className="font-semibold text-secondary mb-2 flex-1">{resource.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{resource.description}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Download className="w-3 h-3" aria-hidden="true" />
                        <span aria-label={`${resource.downloadCount} downloads`}>{resource.downloadCount} downloads</span>
                      </span>
                      {resource.fileUrl && (
                        <Button size="sm" variant="outline" asChild>
                          <a href={resource.fileUrl} download aria-label={`Download ${resource.title}`} data-testid={`button-download-${resource.id}`}>
                            <Download className="w-3 h-3 mr-1" aria-hidden="true" /> Download
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

