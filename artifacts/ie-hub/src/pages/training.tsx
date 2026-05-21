import { Clock, GraduationCap, Globe, CheckCircle, XCircle, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useListTraining } from "@workspace/api-client-react";
import { Link } from "wouter";

export default function Training() {
  const { data: programs, isLoading } = useListTraining();

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-2">Training Programs & eLearning</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Continental digital academy providing capacity building for educators, policymakers and disability organizations across Africa.
        </p>
      </header>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-80 rounded-xl" />)}
        </div>
      ) : (programs ?? []).length === 0 ? (
        <div className="text-center py-20 text-muted-foreground" role="status">
          <GraduationCap className="w-12 h-12 mx-auto mb-4 opacity-30" aria-hidden="true" />
          <p className="text-lg">No training programs available at this time.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
          {(programs ?? []).map((program) => (
            <article key={program.id} className="bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-all group" role="listitem" data-testid={`card-training-${program.id}`}>
              <Link href={`/training/${program.id}`}>
                <div className="cursor-pointer">
                  {program.imageUrl ? (
                    <img src={program.imageUrl} alt="" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" aria-hidden="true" />
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center" aria-hidden="true">
                      <GraduationCap className="w-16 h-16 text-primary/40" />
                    </div>
                  )}
                </div>
              </Link>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="secondary" className="text-xs">{program.level}</Badge>
                  <div className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${program.enrollmentOpen ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {program.enrollmentOpen ? (
                      <><CheckCircle className="w-3 h-3" aria-hidden="true" /> Open</>
                    ) : (
                      <><XCircle className="w-3 h-3" aria-hidden="true" /> Closed</>
                    )}
                  </div>
                </div>
                <Link href={`/training/${program.id}`}>
                  <h2 className="font-semibold text-secondary mb-2 hover:text-primary cursor-pointer transition-colors">{program.title}</h2>
                </Link>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{program.description}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" aria-hidden="true" /> {program.duration}</span>
                  <span className="flex items-center gap-1"><Globe className="w-3 h-3" aria-hidden="true" /> {program.language}</span>
                </div>
                {program.topics.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {program.topics.map((topic) => (
                      <span key={topic} className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">{topic}</span>
                    ))}
                  </div>
                )}
                <Link href={`/training/${program.id}`}>
                  <Button
                    className="w-full group-hover:bg-primary/90 transition-colors"
                    disabled={!program.enrollmentOpen}
                    variant={program.enrollmentOpen ? "default" : "outline"}
                    aria-disabled={!program.enrollmentOpen}
                    data-testid={`button-enroll-${program.id}`}
                  >
                    {program.enrollmentOpen ? (
                      <>View Course & Enroll <ChevronRight className="w-4 h-4 ml-1" /></>
                    ) : "Enrollment Closed"}
                  </Button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
