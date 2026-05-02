"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { conferences } from "@/lib/data/conferences";
import { digitalProperties } from "@/lib/data/digital";
import { networkingProducts } from "@/lib/data/networking";

const VENDOR_TYPES = [
  "Medical Records",
  "Expert Witness",
  "Legal Tech",
  "Court Reporting",
  "Litigation Funding",
  "Marketing/Branding",
  "Insurance",
  "Mediator",
  "Investigative Services",
  "Other",
] as const;

const BUDGETS = [
  "Under $5K",
  "$5–10K",
  "$10–25K",
  "$25–50K",
  "$50K+",
  "Custom",
] as const;

type FormState = {
  name: string;
  company: string;
  title: string;
  email: string;
  phone: string;
  vendorType: string;
  interests: string[];
  tier: string;
  budget: string;
  message: string;
  waitlist: boolean;
};

const interestOptions = [
  ...conferences.map((c) => ({
    value: c.slug,
    label: `${c.name} (Conference)`,
    group: "Conferences",
  })),
  ...networkingProducts.map((n) => ({
    value: n.slug,
    label: `${n.name} (Networking)`,
    group: "Networking",
  })),
  ...digitalProperties.map((d) => ({
    value: d.slug,
    label: `${d.name} (Digital)`,
    group: "Digital",
  })),
];

const initialState: FormState = {
  name: "",
  company: "",
  title: "",
  email: "",
  phone: "",
  vendorType: "",
  interests: [],
  tier: "",
  budget: "",
  message: "",
  waitlist: false,
};

export function ReserveForm() {
  const params = useSearchParams();
  const prefilledEvent = params.get("event");
  const prefilledTier = params.get("tier") ?? "";
  const isWaitlist = params.get("waitlist") === "1";

  const prefilledLabel = useMemo(() => {
    if (!prefilledEvent) return null;
    return interestOptions.find((o) => o.value === prefilledEvent)?.label ??
      null;
  }, [prefilledEvent]);

  const [state, setState] = useState<FormState>(() => ({
    ...initialState,
    interests: prefilledEvent ? [prefilledEvent] : [],
    tier: prefilledTier,
    waitlist: isWaitlist,
  }));
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {},
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setState((s) => ({ ...s, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(s: FormState) {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!s.name.trim()) e.name = "Required";
    if (!s.company.trim()) e.company = "Required";
    if (!s.title.trim()) e.title = "Required";
    if (!s.email.trim()) e.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email))
      e.email = "Enter a valid email";
    if (!s.vendorType) e.vendorType = "Pick one";
    if (s.interests.length === 0)
      e.interests = "Pick at least one opportunity";
    return e;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(state);
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const first = Object.keys(e)[0];
      const el = document.getElementById(`field-${first}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus();
      return;
    }
    setSubmitting(true);
    // TODO: wire to /api/reserve which writes to the Sponsorship Hub
    // Google Sheet (Vendors tab) via a service account, and notifies Carson
    // via Resend. v1 simulates submission client-side.
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-success/30 bg-success-soft p-10 text-center sm:p-14">
        <div className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-success text-paper">
          <CheckCircle2 className="size-6" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Thanks &mdash; Carson will reach out within 24 hours.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          In the meantime, feel free to browse other opportunities. Your details
          are queued for follow-up.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-10">
      {prefilledLabel ? (
        <div className="rounded-2xl border border-accent/30 bg-accent-soft p-5 text-sm">
          <p className="text-ink">
            <span className="font-medium">Pre-filled:</span> {prefilledLabel}
            {prefilledTier ? (
              <>
                {" "}
                · <span className="font-medium">{prefilledTier}</span> tier
              </>
            ) : null}
            {isWaitlist ? " · Waitlist request" : null}
          </p>
        </div>
      ) : null}

      <Fieldset legend="About you">
        <Grid>
          <TextField
            id="name"
            label="Name"
            required
            value={state.name}
            onChange={(v) => setField("name", v)}
            error={errors.name}
          />
          <TextField
            id="company"
            label="Company"
            required
            value={state.company}
            onChange={(v) => setField("company", v)}
            error={errors.company}
          />
          <TextField
            id="title"
            label="Title"
            required
            value={state.title}
            onChange={(v) => setField("title", v)}
            error={errors.title}
          />
          <TextField
            id="email"
            label="Email"
            type="email"
            required
            value={state.email}
            onChange={(v) => setField("email", v)}
            error={errors.email}
          />
          <TextField
            id="phone"
            label="Phone"
            type="tel"
            value={state.phone}
            onChange={(v) => setField("phone", v)}
          />
          <SelectField
            id="vendorType"
            label="Vendor type"
            required
            value={state.vendorType}
            onChange={(v) => setField("vendorType", v)}
            options={VENDOR_TYPES}
            placeholder="Choose a category"
            error={errors.vendorType}
          />
        </Grid>
      </Fieldset>

      <Fieldset legend="What you're interested in">
        <CheckGroup
          id="interests"
          options={interestOptions}
          value={state.interests}
          onChange={(v) => setField("interests", v)}
          error={errors.interests}
        />
        {state.tier ? (
          <div className="mt-6">
            <TextField
              id="tier"
              label="Specific tier (optional)"
              value={state.tier}
              onChange={(v) => setField("tier", v)}
            />
          </div>
        ) : null}
      </Fieldset>

      <Fieldset legend="Budget and message">
        <Grid>
          <SelectField
            id="budget"
            label="Budget range"
            value={state.budget}
            onChange={(v) => setField("budget", v)}
            options={BUDGETS}
            placeholder="Select a range"
          />
        </Grid>
        <div className="mt-6">
          <TextArea
            id="message"
            label="Anything else we should know?"
            value={state.message}
            onChange={(v) => setField("message", v)}
            placeholder="Specific events, decision timeline, attendees you'd like to meet..."
          />
        </div>
      </Fieldset>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          By submitting, you&rsquo;re agreeing to a follow-up email from Carson
          within 24 hours. No spam, ever.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-paper transition-colors hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>Submit interest</>
          )}
        </button>
      </div>
    </form>
  );
}

function Fieldset({
  legend,
  children,
}: {
  legend: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="rounded-2xl border border-subtle bg-paper p-6 sm:p-8">
      <legend className="px-2 text-xs font-medium uppercase tracking-[0.18em] text-accent">
        {legend}
      </legend>
      <div className="pt-2">{children}</div>
    </fieldset>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-5 sm:grid-cols-2">{children}</div>;
}

function FieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-medium text-ink"
    >
      {children}
      {required ? <span className="ml-0.5 text-accent">*</span> : null}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs text-warning">{message}</p>;
}

const inputClasses =
  "block w-full rounded-xl border border-subtle bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10";

function TextField({
  id,
  label,
  required,
  value,
  onChange,
  type = "text",
  error,
}: {
  id: string;
  label: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={`field-${id}`} required={required}>
        {label}
      </FieldLabel>
      <input
        id={`field-${id}`}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `error-${id}` : undefined}
        className={cn(
          inputClasses,
          "mt-1.5",
          error && "border-warning focus:border-warning focus:ring-warning/10",
        )}
      />
      <FieldError message={error} />
    </div>
  );
}

function TextArea({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={`field-${id}`}>{label}</FieldLabel>
      <textarea
        id={`field-${id}`}
        name={id}
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(inputClasses, "mt-1.5 resize-y")}
      />
    </div>
  );
}

function SelectField({
  id,
  label,
  required,
  value,
  onChange,
  options,
  placeholder,
  error,
}: {
  id: string;
  label: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={`field-${id}`} required={required}>
        {label}
      </FieldLabel>
      <select
        id={`field-${id}`}
        name={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        className={cn(
          inputClasses,
          "mt-1.5 appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10",
          error && "border-warning focus:border-warning focus:ring-warning/10",
        )}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'><path d='M1 1l5 5 5-5' stroke='%234b5668' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/></svg>\")",
        }}
      >
        <option value="" disabled>
          {placeholder ?? "Select"}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <FieldError message={error} />
    </div>
  );
}

function CheckGroup({
  id,
  options,
  value,
  onChange,
  error,
}: {
  id: string;
  options: { value: string; label: string; group: string }[];
  value: string[];
  onChange: (v: string[]) => void;
  error?: string;
}) {
  const grouped = useMemo(() => {
    return options.reduce<Record<string, typeof options>>((acc, opt) => {
      acc[opt.group] = acc[opt.group] || [];
      acc[opt.group].push(opt);
      return acc;
    }, {});
  }, [options]);

  function toggle(v: string) {
    if (value.includes(v)) onChange(value.filter((x) => x !== v));
    else onChange([...value, v]);
  }

  return (
    <div id={`field-${id}`}>
      <div className="space-y-6">
        {Object.entries(grouped).map(([group, opts]) => (
          <div key={group}>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              {group}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {opts.map((opt) => {
                const checked = value.includes(opt.value);
                return (
                  <label
                    key={opt.value}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors",
                      checked
                        ? "border-ink bg-ink text-paper"
                        : "border-subtle bg-paper text-ink hover:border-ink",
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(opt.value)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-4 shrink-0 items-center justify-center rounded-[5px] border",
                        checked
                          ? "border-paper bg-paper"
                          : "border-subtle bg-paper",
                      )}
                    >
                      {checked ? (
                        <span className="size-2 rounded-[2px] bg-ink" />
                      ) : null}
                    </span>
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <FieldError message={error} />
    </div>
  );
}
