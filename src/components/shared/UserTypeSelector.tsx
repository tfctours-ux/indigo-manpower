"use client";

import type { ContactFormPayload } from "@/types";

interface UserTypeSelectorProps {
  value: ContactFormPayload["userType"];
  onChange: (value: ContactFormPayload["userType"]) => void;
}

const userTypeOptions: Array<{
  value: ContactFormPayload["userType"];
  label: string;
}> = [
  { value: "employer", label: "Employer looking to hire" },
  { value: "jobseeker", label: "Job Seeker looking for work" },
];

export function UserTypeSelector({ value, onChange }: UserTypeSelectorProps) {
  return (
    <fieldset className="mt-5">
      <legend className="text-sm font-semibold text-charcoal dark:text-offwhite">
        I am a:
      </legend>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {userTypeOptions.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-center gap-3 rounded-xl border border-[--color-border] bg-offwhite px-4 py-3 text-sm font-medium text-charcoal transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/10 dark:bg-[#111111] dark:text-offwhite"
          >
            <input
              type="radio"
              name="userType"
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="h-4 w-4 accent-primary"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
