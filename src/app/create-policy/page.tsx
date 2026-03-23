'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Loader2, Sparkles, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import { format, formatISO } from 'date-fns';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useState, useRef } from 'react';
import { db } from '@/lib/db';
import { generatePolicyDraft } from '@/ai/flows/generate-policy-draft-flow';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  effectiveDate: z.date({ required_error: 'An effective date is required.' }),
  content: z.string().min(50, 'Policy content must be at least 50 characters.'),
  aiKeywords: z.string().optional(),
});

export default function CreatePolicyPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      content: '',
      aiKeywords: '',
    },
  });

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          variant: 'destructive',
          title: 'File too large',
          description: 'Please upload a file smaller than 5MB.',
        });
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        form.setValue('content', text, { shouldValidate: true });
        toast({
          title: 'File Uploaded',
          description: 'The policy content has been populated from the file.',
        });
      };
      reader.onerror = () => {
        toast({
          variant: 'destructive',
          title: 'Upload Failed',
          description: 'Could not read the file. Please try again.',
        });
      };
      reader.readAsText(file);
    }
    if (event.target) {
      event.target.value = '';
    }
  };

  async function handleGenerateDraft() {
    const keywords = form.getValues('aiKeywords');
    if (!keywords) {
      toast({
        variant: 'destructive',
        title: 'Keywords required',
        description: 'Please enter some keywords to generate a draft.',
      });
      return;
    }
    setIsGenerating(true);
    try {
      const result = await generatePolicyDraft({ keywords });
      form.setValue('content', result.draftPolicy, { shouldValidate: true });
      toast({
        title: 'Draft Generated',
        description: 'The policy content has been populated by AI.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate a draft. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate saving to DB
    setTimeout(() => {
      const newPolicy = {
        id: `p${db.policies.length + 1}`,
        title: values.title,
        description: values.description,
        content: values.content,
        effectiveDate: formatISO(values.effectiveDate),
        createdAt: formatISO(new Date()),
      };
      db.policies.push(newPolicy);

      toast({
        title: 'Policy Created',
        description: `The policy "${values.title}" has been successfully created.`,
      });
      router.push('/dashboard');
      setIsSubmitting(false);
    }, 1000);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Policy</CardTitle>
        <CardDescription>Fill out the details below to add a new company policy.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="md:col-span-2 space-y-8">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Policy Title</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Remote Work Policy" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Short Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="A brief summary of the policy" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="effectiveDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Effective Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn('w-[240px] pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}
                            >
                              {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date('1900-01-01')}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="md:col-span-1 space-y-4 rounded-lg bg-secondary/50 p-6">
                <h3 className="font-semibold text-lg flex items-center"><Sparkles className="mr-2 h-5 w-5 text-primary" /> Policy Assistant</h3>
                <p className="text-sm text-muted-foreground">
                  Need to start from an existing document? Upload it here. Or, generate a new draft using AI.
                </p>

                <input type="file" ref={fileInputRef} onChange={handleFileSelect} accept=".txt,.md,.html,text/plain" style={{ display: 'none' }} />
                <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()} className="w-full">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Policy File
                </Button>
                
                <Separator/>

                <FormField
                  control={form.control}
                  name="aiKeywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Keywords for AI</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., social media usage, ethics" {...field} />
                      </FormControl>
                      <FormDescription>
                        Provide a few topics for the AI to write about.
                      </FormDescription>
                    </FormItem>
                  )}
                />
                <Button type="button" onClick={handleGenerateDraft} disabled={isGenerating} className="w-full">
                  {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Generate Draft
                </Button>
              </div>
            </div>

            <Separator/>
            
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Policy Content</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Write the full policy text here, or use the AI assistant to generate a draft." className="min-h-[300px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="flex justify-end">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Policy
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
