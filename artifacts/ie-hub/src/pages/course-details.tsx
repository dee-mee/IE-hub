import { useRoute } from "wouter";
import { 
  useGetTraining, 
  useListTrainingLessons, 
  useEnrollInTraining 
} from "@workspace/api-client-react";
import { 
  GraduationCap, 
  Clock, 
  Globe, 
  ChevronRight, 
  PlayCircle, 
  FileText, 
  CheckCircle,
  ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { useState } from "react";
import { Link } from "wouter";
import { toast } from "@/hooks/use-toast";

export default function CourseDetails() {
  const [, params] = useRoute("/training/:id");
  const id = parseInt(params?.id ?? "0", 10);
  
  const { data: program, isLoading: loadingProgram } = useGetTraining(id);
  const { data: modules, isLoading: loadingLessons } = useListTrainingLessons(id);
  const enrollMutation = useEnrollInTraining();

  const [enrolled, setEnrolled] = useState(false);

  const handleEnroll = async () => {
    try {
      await enrollMutation.mutateAsync({ 
        id, 
        data: { userId: "current-user" } // Mock user ID for now
      });
      setEnrolled(true);
      toast({
        title: "Success",
        description: "You have successfully enrolled in the program.",
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to enroll. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (loadingProgram) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Skeleton className="h-10 w-64 mb-6" />
        <Skeleton className="h-64 w-full rounded-xl mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Skeleton className="h-8 w-48 mb-4" />
            <Skeleton className="h-32 w-full mb-6" />
          </div>
          <div>
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!program) return <div>Program not found</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/training">
        <Button variant="ghost" className="mb-6 gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Programs
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Content */}
        <div className="lg:col-span-2">
          <div className="mb-8">
            <h1 className="text-4xl font-serif font-bold text-secondary mb-4">{program.title}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {program.duration}</span>
              <span className="flex items-center gap-1"><Globe className="w-4 h-4" /> {program.language}</span>
              <span className="flex items-center gap-1"><GraduationCap className="w-4 h-4" /> {program.level}</span>
            </div>
            
            <div className="ie-accent-line" />
            
            <div className="prose prose-slate max-w-none">
              <h2 className="text-xl font-semibold text-secondary mb-3">About this Course</h2>
              <p className="text-muted-foreground leading-relaxed">
                {program.description}
              </p>
            </div>
          </div>

          <section>
            <h2 className="text-2xl font-serif font-bold text-secondary mb-6">Course Content</h2>
            {loadingLessons ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => <Skeleton key={i} className="h-16 w-full" />)}
              </div>
            ) : (
              <Accordion type="single" collapsible className="w-full">
                {(modules ?? []).map((module, idx) => (
                  <AccordionItem key={module.id} value={`module-${module.id}`}>
                    <AccordionTrigger className="hover:no-underline px-4 bg-muted/50 rounded-lg mb-2">
                      <div className="flex items-center gap-4 text-left">
                        <span className="text-sm font-bold text-primary bg-primary/10 w-8 h-8 flex items-center justify-center rounded-full">
                          {idx + 1}
                        </span>
                        <div>
                          <p className="font-semibold text-secondary">{module.title}</p>
                          <p className="text-xs text-muted-foreground">{module.lessons?.length || 0} Lessons</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pb-4 px-12">
                      <ul className="space-y-3">
                        {module.lessons?.map((lesson) => (
                          <li key={lesson.id} className="flex items-center justify-between py-2 border-b border-muted last:border-0">
                            <div className="flex items-center gap-3">
                              {lesson.videoUrl ? (
                                <PlayCircle className="w-4 h-4 text-primary" />
                              ) : (
                                <FileText className="w-4 h-4 text-muted-foreground" />
                              )}
                              <span className="text-sm text-slate-700">{lesson.title}</span>
                            </div>
                            {enrolled && (
                              <Button variant="ghost" size="sm" className="h-8 text-xs text-primary">
                                View Lesson <ChevronRight className="w-3 h-3 ml-1" />
                              </Button>
                            )}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </section>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <div className="bg-card border rounded-2xl p-6 shadow-sm">
              <div className="aspect-video bg-slate-100 rounded-xl mb-6 overflow-hidden relative group">
                {program.imageUrl ? (
                  <img src={program.imageUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <GraduationCap className="w-16 h-16 text-primary/20" />
                  </div>
                )}
                <div className="absolute inset-0 bg-secondary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="w-12 h-12 text-white" />
                </div>
              </div>

              <div className="space-y-4">
                {enrolled ? (
                  <div className="bg-green-50 text-green-700 p-4 rounded-xl flex items-center gap-3 border border-green-100 mb-4">
                    <CheckCircle className="w-5 h-5" />
                    <div className="text-sm">
                      <p className="font-bold">Enrolled</p>
                      <p>You have access to all lessons.</p>
                    </div>
                  </div>
                ) : (
                  <Button 
                    className="w-full h-12 text-lg font-semibold" 
                    onClick={handleEnroll}
                    disabled={!program.enrollmentOpen || enrollMutation.isPending}
                  >
                    {program.enrollmentOpen ? "Enroll in Program" : "Enrollment Closed"}
                  </Button>
                )}
                
                <div className="pt-4 border-t border-muted">
                  <h3 className="text-sm font-semibold text-secondary mb-3">This program includes:</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <PlayCircle className="w-4 h-4" /> Full on-demand video lessons
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <FileText className="w-4 h-4" /> Downloadable course materials
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4" /> Certificate of completion
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Globe className="w-4 h-4" /> Access in {program.language}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-orange-50 border border-orange-100 rounded-xl">
              <p className="text-xs text-orange-800 leading-relaxed">
                <strong>Note:</strong> All certificates issued by IE Hub Africa are recognized across the partner regional steering committee member countries.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
