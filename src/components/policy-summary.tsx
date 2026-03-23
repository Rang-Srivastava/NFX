'use client';
import { useState } from 'react';
import { Button } from './ui/button';
import { summarizePolicyContent } from '@/ai/flows/summarize-policy-content';
import { Loader2, Sparkles, FileText } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useToast } from '@/hooks/use-toast';

interface PolicySummaryProps {
    content: string;
}

export function PolicySummary({ content }: PolicySummaryProps) {
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSummarize = async () => {
        setIsLoading(true);
        setSummary('');
        try {
            const result = await summarizePolicyContent({ policyContent: content });
            setSummary(result.summary);
            toast({
                title: 'Summary Generated',
                description: 'AI-powered summary is ready.',
            })
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Summarization Failed',
                description: 'Could not generate summary. Please try again.',
            });
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center"><Sparkles className="mr-2 h-5 w-5 text-primary" /> AI Assistant</CardTitle>
                <CardDescription>
                    Use AI to quickly summarize this policy.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Button onClick={handleSummarize} disabled={isLoading} className="w-full mb-4">
                    {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <FileText className="mr-2 h-4 w-4" />
                    )}
                    Generate Summary
                </Button>
                {summary && (
                    <Alert>
                        <Sparkles className="h-4 w-4" />
                        <AlertTitle>AI-Generated Summary</AlertTitle>
                        <AlertDescription className="mt-2 text-sm text-muted-foreground">
                            {summary}
                        </AlertDescription>
                    </Alert>
                )}
            </CardContent>
        </Card>
    );
}
