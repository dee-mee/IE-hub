import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Mail, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useSubmitContact } from "@workspace/api-client-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  organization: z.string().optional().default(""),
  country: z.string().optional().default(""),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

type FormValues = z.infer<typeof formSchema>;

const COUNTRIES = ["Kenya", "Uganda", "Tanzania", "Ethiopia", "Rwanda", "DRC", "Sudan", "South Sudan", "Chad", "Niger", "Somalia", "Other"];

export default function Contact() {
  const { toast } = useToast();
  const submitContact = useSubmitContact();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", organization: "", country: "", subject: "", message: "" },
  });

  function onSubmit(values: FormValues) {
    submitContact.mutate(
      { data: { ...values, organization: values.organization ?? "", country: values.country ?? "" } },
      {
        onSuccess: () => {
          toast({ title: "Message sent", description: "Thank you for your message. We will get back to you within 2-3 business days." });
          form.reset();
        },
        onError: () => {
          toast({ title: "Error", description: "Failed to send message. Please try again.", variant: "destructive" });
        },
      }
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-2">Contact Us</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Get in touch with the IE Hub team. We are based in Nairobi, Kenya and serve the whole of Africa.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact info */}
        <aside>
          <h2 className="text-lg font-semibold text-secondary mb-6">Get in Touch</h2>
          <div className="space-y-6">
            {[
              { icon: MapPin, label: "Address", value: "LM International Regional Hub Africa, Nairobi, Kenya" },
              { icon: Mail, label: "Email", value: "info@iehub.africa" },
              { icon: Globe, label: "Platform", value: "Continental scope — all 54 African countries" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium text-secondary">{label}</p>
                  <p className="text-sm text-muted-foreground">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-muted/30 rounded-xl">
            <h3 className="text-sm font-semibold text-secondary mb-2">LM International Contact</h3>
            <p className="text-sm text-muted-foreground">
              For procurement and partnership inquiries:<br />
              <span className="text-primary">kenya.procurement@lminternational.org</span>
            </p>
          </div>
        </aside>

        {/* Contact form */}
        <div className="lg:col-span-2">
          <div className="bg-card border rounded-xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-secondary mb-6">Send a Message</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate aria-label="Contact form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name <span aria-label="required">*</span></FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Your full name" data-testid="input-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address <span aria-label="required">*</span></FormLabel>
                      <FormControl>
                        <Input {...field} type="email" placeholder="your@email.com" data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField control={form.control} name="organization" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Organization</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Your organization" data-testid="input-organization" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="country" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-country">
                            <SelectValue placeholder="Select country" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {COUNTRIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>

                <FormField control={form.control} name="subject" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject <span aria-label="required">*</span></FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="What is your message about?" data-testid="input-subject" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="message" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message <span aria-label="required">*</span></FormLabel>
                    <FormControl>
                      <Textarea {...field} placeholder="Your message..." rows={5} data-testid="input-message" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <Button type="submit" className="w-full" disabled={submitContact.isPending} data-testid="button-submit">
                  {submitContact.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
