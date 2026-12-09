/**
 * Create Form Dialog Component
 *
 * Dialog to save forms for event creation and editing
 */

'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { FormEditor } from '@/components/forms/FormEditor';
import type { RegistrationFormSchema } from '@/types/registration';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Eraser, RotateCcw, Trash2 } from 'lucide-react';
import { VALIDATION_PATTERNS } from '@/types/form';

interface CreateFormDialog {
  form?: RegistrationFormSchema;
  onFormSave: (form?: RegistrationFormSchema) => void;
}

const BLANK_FORM: RegistrationFormSchema = { autoAccept: false, fields: [] };

const DEFAULT_FORM: RegistrationFormSchema = {
  autoAccept: true,
  fields: [
    {
      id: "first_name",
      type: "text",
      label: "First Name",
      placeholder: "e.g. John",
      // validation: {
      //   pattern: VALIDATION_PATTERNS.name
      // },
      required: true,
      editable: false,
    },
    {
      id: "last_name",
      type: "text",
      label: "Last Name",
      placeholder: "e.g. Doe",
      // validation: {
      //   pattern: VALIDATION_PATTERNS.name
      // },
      required: true,
      editable: false,
    },
    {
      id: "email",
      type: "text",
      label: "U of T Email",
      placeholder: "e.g. johndoe@mail.utoronto.ca",
      // validation: {
      //   pattern: VALIDATION_PATTERNS.uoftEmail
      // },
      required: true,
      editable: false,
    },
    {
      id: "utorid",
      type: "text",
      label: "UTORid",
      placeholder: "e.g. johndo47",
      // validation: {
      //   pattern: VALIDATION_PATTERNS.utorid
      // },
      required: true,
      editable: false,
    },
    {
      id: "discipline_year",
      type: "text",
      label: "Discipline & Year",
      placeholder: "e.g. ECE 2T7",
      required: true,
      editable: false,
    }
  ]
}

export function RegistrationFormDialog({
  form: initialForm,
  onFormSave: onFormSave
}: Readonly<CreateFormDialog>) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<RegistrationFormSchema>(initialForm ?? DEFAULT_FORM);
  const [lastForm, setLastForm] = useState<RegistrationFormSchema | undefined>(initialForm);

  const handleClear = () => {
    setForm(BLANK_FORM);
  }

  const handleLoadDefault = () => {
    setForm(DEFAULT_FORM);
  }

  const handleDelete = () => {
    setForm(BLANK_FORM);
    setLastForm(undefined);
    onFormSave(undefined);
    setOpen(false);
  }

  const handleCancel = () => {
    setForm(lastForm ?? DEFAULT_FORM);
    setOpen(false);
  }

  const handleSave = () => {
    setLastForm(form);
    onFormSave(form);
    setOpen(false);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setOpen(true);
    } else {
      handleCancel();
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          {lastForm ? "Edit Form" : "Create Form"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{lastForm ? "Edit Form" : "Create New Form"}</DialogTitle>
          <DialogDescription>
            {`${lastForm ? "Edit the" : "Create a new"} form for this event. Add or edit fields below.`}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-6 py-2">
          <div className="flex flex-row justify-between items-center">
            <Button
              variant="destructive"
              onClick={handleClear}
            >
              <Eraser className="h-4 w-4" />
              Clear Form
            </Button>

            <Button
              onClick={handleLoadDefault}
            >
              <RotateCcw className="h-4 w-4" />
              Load Default Form
            </Button>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="autoAccept">Auto Accept</Label>
            <Checkbox
              id="autoAccept"
              checked={form.autoAccept}
              onCheckedChange={(checked) => setForm({ ...form, autoAccept: !!checked })}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="zeffyLink">Zeffy Payment Link (optional)</Label>
            <Input
              id="zeffyLink"
              type="url"
              placeholder="https://www.zeffy.com/en-CA/ticketing/your-event"
              value={form.payment?.zeffyLink ?? ''}
              onChange={(e) => {
                const zeffyLink = e.target.value.trim();
                setForm({ ...form, payment: zeffyLink ? { zeffyLink } : null });
              }}
            />
            <p className="text-sm text-muted-foreground">
              Adding a link makes this a paid event: registrants must pay on Zeffy, using the same
              email as on this form, before they can submit. Leave empty for a free event.
            </p>
          </div>

          <FormEditor fields={form.fields} onFieldsChange={(newFields) => {
            setForm({ ...form, fields: newFields });
          }} />
        </div>

        <DialogFooter className="flex flex-row justify-between items-center">
          <Button
            variant="destructive"
            onClick={handleDelete}
            className="gap-2"
            disabled={lastForm == null}
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>

          <div className="flex gap-2 ml-auto">
            <Button
              variant="outline"
              onClick={handleCancel}
            >
              Cancel
            </Button>

            <Button
              onClick={handleSave}
            >
              Save
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
