"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useTransition } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { updateUserOccupation } from "@/app/actions";
import { Textarea } from "../ui/textarea";

const occupationSchema = z.object({
  occupation: z.string().min(2, {
    message: "Occupation must be at least 2 characters.",
  }),
  courses: z.string().min(2, {
    message: "Please tell us about a course.",
  }),
});

export function OccupationForm() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof occupationSchema>>({
    resolver: zodResolver(occupationSchema),
    defaultValues: {
      occupation: "",
      courses: "",
    },
  });

  function onSubmit(values: z.infer<typeof occupationSchema>) {
    startTransition(async () => {
      const result = await updateUserOccupation(values);
      if (result.success) {
        toast({
          title: "Information Updated!",
          description: "Thank you for sharing more about yourself.",
        });
        form.reset();
      } else {
        toast({
          variant: "destructive",
          title: "Update Failed",
          description: result.message || "An unexpected error occurred.",
        });
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="occupation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>What is your current occupation?</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Software Engineer" {...field} disabled={isPending} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="courses"
          render={({ field }) => (
            <FormItem>
              <FormLabel>What courses are you taking to improve your skills?</FormLabel>
              <FormControl>
                <Textarea placeholder="e.g., Advanced React, AI Prompt Engineering" {...field} disabled={isPending} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full font-bold" disabled={isPending}>
          {isPending ? "Submitting..." : "Submit"}
        </Button>
      </form>
    </Form>
  );
}
