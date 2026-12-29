"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { ColumnDef } from "@tanstack/react-table";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { ConfirmDialog } from "@/components/ui/dialog";
import { Field, Input, Select } from "@/components/ui/field";
import { StatusBadge } from "@/components/ui/status-badge";
import { statuses, statusLabels, type ApplicationStatus } from "@/lib/application-status";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  mobile: z.string().refine((v) => v.replace(/\D/g, "").length >= 10, "Enter a mobile number with at least 10 digits."),
  level: z.string().min(1, "Choose a skill level."),
  note: z.string(),
});

type Row = { candidate: string; job: string; status: ApplicationStatus };
const rows: Row[] = statuses.map((status, i) => ({ candidate: `Sample candidate ${i + 1}`, job: `Sample job ${(i % 3) + 1}`, status }));
const columns: ColumnDef<Row>[] = [
  { accessorKey: "candidate", header: "Candidate" },
  { accessorKey: "job", header: "Job" },
  { id: "status", accessorFn: (row) => statusLabels[row.status], header: "Status", cell: ({ row }) => <StatusBadge status={row.original.status} /> },
];

export function Demos() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues: { name: "", mobile: "", level: "", note: "" } });
  return (
    <>
      <section><h2 className="mb-5 text-2xl">Buttons and messages</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="main" onClick={() => toast.success("This is a success message.")}>Main button</Button>
          <Button onClick={() => toast.error("This is an error message.")}>Second button</Button>
          <Button variant="outline" loading>Loading</Button>
          <ConfirmDialog trigger={<Button variant="outline">Ask first</Button>} title="Close this sample job?" description="This only shows how the question looks." confirmLabel="Close job" onConfirm={() => { toast.success("Confirmed. Nothing was changed."); }} />
        </div>
      </section>
      <section className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <Card>
          <h2 className="mb-5 text-2xl">Form</h2>
          <form noValidate className="grid gap-4" onSubmit={handleSubmit(() => { toast.success("The form is correct. Nothing was saved."); reset(); })}>
            <Field label="Full name" required error={errors.name?.message}><Input autoComplete="name" {...register("name")} /></Field>
            <Field label="Mobile number" required hint="Example: 01XXXXXXXXX" error={errors.mobile?.message}><Input type="tel" autoComplete="tel" {...register("mobile")} /></Field>
            <Field label="Skill level" required error={errors.level?.message}><Select {...register("level")}><option value="">Select</option><option>Skilled</option><option>Semi-skilled</option><option>General worker</option></Select></Field>
            <Field label="Note"><Input {...register("note")} /></Field>
            <Button type="submit">Check the form</Button>
          </form>
        </Card>
        <Card className="min-w-0"><h2 className="mb-5 text-2xl">List</h2><DataTable label="Sample applications" columns={columns} data={rows} pageSize={5} emptyTitle="No applications yet" emptyText="They appear here when candidates apply." /></Card>
      </section>
    </>
  );
}
