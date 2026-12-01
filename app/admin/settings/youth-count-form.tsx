'use client';

import { useActionState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { updateYouthCountAction } from '@/app/actions/settings';

export function YouthCountForm({ initialCount }: { initialCount: number }) {
  const [state, formAction, isPending] = useActionState(updateYouthCountAction, { success: false });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Youth and friends number</CardTitle>
        <CardDescription>The number shown on the home page under Youth &amp; Friends.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="flex flex-col sm:flex-row sm:items-end gap-3 max-w-md">
          <Input name="count" label="Number to show" type="number" min="1" defaultValue={initialCount} required />
          <Button type="submit" isLoading={isPending} className="shrink-0 h-11">
            Save number
          </Button>
        </form>
        <p role="status" className="pt-3 text-sm">
          {state.error && <span className="text-[var(--error)]">{state.error}</span>}
          {state.success && <span className="text-[var(--success)]">{state.message}</span>}
        </p>
      </CardContent>
    </Card>
  );
}
