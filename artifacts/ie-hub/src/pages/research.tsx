import { useState } from "react";
import { FileText, Download, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useListResearch } from "@workspace/api-client-react";

const TYPES = ["All", "research", "policy", "report"];

export default function Research() {
  const [type, setType] = useState("");

  const { data: items, isLoading } = useListResearch(type ? { type: type as "research" | "policy" | "report" } : {});

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-2">Research & Policy</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Evidence-based research, policy briefs and reports advancing inclusive education across Africa.
        </p>
      </header>

      {/* Type filter */}
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter by type">
        {TYPES.map((t) => (
          <button
            key={t}
            onClick={() => setType(t === "All" ? "" : t)}
            aria-pressed={type === (t === "All" ? "" : t)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              type === (t === "All" ? "" : t)
                ? "bg-primary text-primary-foreground"
                : "bg-card border hover:bg-muted text-foreground"
            }`}
            data-testid={`button-filter-${t}`}
          >
            {t === "All" ? "All" : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-36 rounded-xl" />)}
        </div>
      ) : (items ?? []).length === 0 ? (
        <div className="text-center py-20 text-muted-foreground" role="status">
          <FileText className="w-12 h-12 mx-auto mb-4 opacity-30" aria-hidden="true" />
          <p className="text-lg">No publications found.</p>
        </div>
      ) : (
        <div className="space-y-4" role="list">
          {(items ?? []).map((item) => (
            <article key={item.id} className="bg-card border rounded-xl p-6 hover:shadow-md transition-shadow flex gap-4" role="listitem" data-testid={`card-research-${item.id}`}>
              <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap gap-2 mb-2">
                  <Badge variant="secondary" className="text-xs capitalize">{item.type}</Badge>
                  {item.country && <Badge variant="outline" className="text-xs">{item.country}</Badge>}
                </div>
                <h2 className="font-semibold text-secondary mb-1">{item.title}</h2>
                {item.authors && (
                  <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                    <Users className="w-3 h-3" aria-hidden="true" /> {item.authors}
                  </p>
                )}
                <p className="text-sm text-muted-foreground line-clamp-2">{item.abstract}</p>
                <div className="flex items-center justify-between mt-3">
                  <time className="text-xs text-muted-foreground" dateTime={item.publishedAt}>
                    {new Date(item.publishedAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
                  </time>
                  {item.fileUrl && (
                    <Button size="sm" variant="outline" asChild>
                      <a href={item.fileUrl} download aria-label={`Download ${item.title}`} data-testid={`button-download-${item.id}`}>
                        <Download className="w-3 h-3 mr-1" aria-hidden="true" /> Download PDF
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
