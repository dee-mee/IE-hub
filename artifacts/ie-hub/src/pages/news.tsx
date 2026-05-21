import { useState } from "react";
import { Calendar, MapPin, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useListNews } from "@workspace/api-client-react";

export default function News() {
  const [activeTab, setActiveTab] = useState<"" | "news" | "event">("");

  const { data: items, isLoading } = useListNews(activeTab ? { type: activeTab } : {});

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-2">News & Events</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          The latest updates, stories and events from the IE Hub network across Africa.
        </p>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 mb-8" role="tablist" aria-label="Filter news and events">
        {(["", "news", "event"] as const).map((t) => (
          <button
            key={t || "all"}
            role="tab"
            aria-selected={activeTab === t}
            onClick={() => setActiveTab(t)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === t ? "bg-primary text-primary-foreground" : "bg-card border hover:bg-muted"}`}
            data-testid={`tab-${t || "all"}`}
          >
            {t === "" ? "All" : t === "news" ? "News" : "Events"}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)}
        </div>
      ) : (items ?? []).length === 0 ? (
        <div className="text-center py-20 text-muted-foreground" role="status">
          <FileText className="w-12 h-12 mx-auto mb-4 opacity-30" aria-hidden="true" />
          <p>No items found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {(items ?? []).map((item) => (
            <article key={item.id} className={`bg-card border rounded-xl overflow-hidden hover:shadow-md transition-shadow ${item.type === "event" ? "border-l-4 border-l-accent" : ""}`} role="listitem" data-testid={`card-${item.type}-${item.id}`}>
              {item.imageUrl && (
                <img src={item.imageUrl} alt="" className="w-full h-44 object-cover" aria-hidden="true" />
              )}
              <div className="p-5">
                <Badge
                  className={`mb-3 text-xs ${item.type === "event" ? "bg-accent/10 text-accent-foreground border-accent/30" : "bg-primary/10 text-primary border-primary/30"}`}
                  variant="outline"
                >
                  {item.type === "event" ? "Event" : "News"}
                </Badge>
                <h2 className="font-semibold text-secondary mb-2 line-clamp-2">{item.title}</h2>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-3">{item.summary}</p>
                <div className="space-y-1 text-xs text-muted-foreground">
                  {item.location && (
                    <p className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" aria-hidden="true" /> {item.location}
                    </p>
                  )}
                  {item.eventDate && (
                    <time className="flex items-center gap-1 text-primary font-semibold" dateTime={item.eventDate}>
                      <Calendar className="w-3 h-3" aria-hidden="true" />
                      {new Date(item.eventDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                    </time>
                  )}
                  {!item.eventDate && (
                    <time dateTime={item.publishedAt} className="flex items-center gap-1">
                      <FileText className="w-3 h-3" aria-hidden="true" />
                      {new Date(item.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                    </time>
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
