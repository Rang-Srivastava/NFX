'use client';
import { useState, useRef, useEffect } from 'react';
import { Policy } from '@/lib/types';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { useToast } from '@/hooks/use-toast';
import { formatISO } from 'date-fns';
import { db } from '@/lib/db';
import { useRouter } from 'next/navigation';

interface PolicyAcknowledgeFormProps {
  policy: Policy;
  userId: string;
}

export function PolicyAcknowledgeForm({ policy, userId }: PolicyAcknowledgeFormProps) {
  const [isChecked, setIsChecked] = useState(false);
  const [isScrolledToEnd, setIsScrolledToEnd] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const router = useRouter();

  const handleScroll = () => {
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current!;
    if (scrollTop + clientHeight >= scrollHeight - 10) { // 10px buffer
      setIsScrolledToEnd(true);
    }
  };

  useEffect(() => {
    const ref = scrollRef.current;
    if (ref) {
      ref.addEventListener('scroll', handleScroll);
      // Initial check in case content is not scrollable
      if (ref.scrollHeight <= ref.clientHeight) {
        setIsScrolledToEnd(true);
      }
      return () => ref.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleAcknowledge = () => {
    const newAcknowledgment = {
      id: `a${db.acknowledgments.length + 1}`,
      policyId: policy.id,
      userId: userId,
      acknowledgedAt: formatISO(new Date()),
    };
    db.acknowledgments.push(newAcknowledgment);

    toast({
      title: 'Success!',
      description: 'You have successfully acknowledged the policy.',
    });
    
    // Force a re-render/navigation to update UI state
    router.refresh();
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        ref={scrollRef}
        className="h-[50vh] overflow-y-auto rounded-lg border bg-secondary/20 p-6"
      >
        <div dangerouslySetInnerHTML={{ __html: policy.content.replace(/\n/g, '<br />') }} />
      </div>

      <div className="flex items-center space-x-2 rounded-md border p-4">
        <Checkbox
          id="terms"
          checked={isChecked}
          onCheckedChange={(checked) => setIsChecked(checked as boolean)}
          disabled={!isScrolledToEnd}
        />
        <Label
          htmlFor="terms"
          className={!isScrolledToEnd ? 'text-muted-foreground' : ''}
        >
          I have read and understood this policy.
        </Label>
      </div>

      <Button
        onClick={handleAcknowledge}
        disabled={!isChecked}
        className="w-full"
      >
        Acknowledge
      </Button>

      {!isScrolledToEnd && (
        <p className="text-center text-sm text-muted-foreground">
          Please scroll to the bottom of the policy to enable acknowledgment.
        </p>
      )}
    </div>
  );
}
