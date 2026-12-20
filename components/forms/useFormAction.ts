"use client";

import { useActionState, useTransition } from "react";
import type { FormState } from "@/lib/types";

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;

/**
 * Like useActionState, but submits through onSubmit instead of <form action>.
 * React resets a form after an action-driven submit; going through onSubmit
 * keeps what the person typed when the server returns an error, so a long
 * article or prayer request is never lost.
 */
export function useFormAction(action: Action) {
  const [state, dispatch, actionPending] = useActionState(action, {} as FormState);
  const [transitionPending, startTransition] = useTransition();

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLElement | null;
    const formData = new FormData(event.currentTarget, submitter);
    startTransition(() => dispatch(formData));
  }

  return { state, onSubmit, pending: actionPending || transitionPending };
}
