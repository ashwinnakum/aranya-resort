import { Link, Navigate, useNavigate, useSearchParams } from "react-router"
import { Controller, useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Check, Circle } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import { useApp } from "@/state/AppState"
import { AuthShell } from "./AuthShell"
import { PasswordInput } from "./PasswordInput"
import { FLUID, INPUT_CLASS, SUBMIT_CLASS, safeRedirect } from "./authShared"

const RULES = [
  { id: "length", label: "At least 8 characters", test: (v: string) => v.length >= 8 },
  { id: "number", label: "One number", test: (v: string) => /\d/.test(v) },
  { id: "upper", label: "One uppercase letter", test: (v: string) => /[A-Z]/.test(v) },
] as const

const schema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name, at least 2 letters.").max(60, "Keep your name under 60 characters."),
    email: z.string().trim().min(1, "Enter your email address.").email("Enter an email like name@example.com."),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[\d\s]{10,15}$/, "Enter a 10 digit mobile number, with or without +91.")
      .or(z.literal("")),
    password: z
      .string()
      .min(8, "Use at least 8 characters.")
      .regex(/\d/, "Add at least one number.")
      .regex(/[A-Z]/, "Add at least one uppercase letter."),
    confirm: z.string().min(1, "Type your password again."),
    terms: z.boolean().refine((v) => v, "Please accept the terms to create an account."),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "The two passwords do not match." })
type Values = z.infer<typeof schema>

const STRENGTH = [
  { label: "Too weak", tone: "[&>[data-slot=progress-indicator]]:bg-destructive" },
  { label: "Weak", tone: "[&>[data-slot=progress-indicator]]:bg-destructive" },
  { label: "Almost there", tone: "[&>[data-slot=progress-indicator]]:bg-clay" },
  { label: "Strong", tone: "[&>[data-slot=progress-indicator]]:bg-primary" },
]

function StrengthMeter({ value }: { value: string }) {
  const reduce = useReducedMotion()
  const passed = RULES.filter((r) => r.test(value)).length
  const level = STRENGTH[passed]
  return (
    <div className="flex flex-col gap-3" aria-live="polite">
      <div className="flex items-center gap-4">
        <Progress
          value={(passed / RULES.length) * 100}
          aria-label="Password strength"
          className={cn("h-1.5 [&>[data-slot=progress-indicator]]:duration-500", level.tone)}
        />
        <span className="w-24 shrink-0 text-right text-xs font-semibold text-muted-foreground">
          {value ? level.label : "Not set"}
        </span>
      </div>
      <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-4">
        {RULES.map((r) => {
          const ok = r.test(value)
          return (
            <li
              key={r.id}
              className={cn(
                "flex items-center gap-2 text-xs transition-colors duration-300",
                ok ? "text-foreground" : "text-muted-foreground"
              )}
            >
              <span className="relative grid size-4 place-items-center">
                <Circle className={cn("absolute size-4 transition-opacity duration-300", ok && "opacity-0")} aria-hidden />
                <motion.span
                  className="absolute grid size-4 place-items-center rounded-full bg-primary text-primary-foreground"
                  initial={false}
                  animate={ok ? { opacity: 1, transform: "scale(1)" } : { opacity: 0, transform: reduce ? "scale(1)" : "scale(0.6)" }}
                  transition={{ duration: 0.35, ease: FLUID }}
                  aria-hidden
                >
                  <Check className="size-2.5" weight="bold" />
                </motion.span>
              </span>
              {r.label}
              <span className="sr-only">{ok ? "(done)" : "(not yet)"}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function RegisterPage() {
  const { user, register: createAccount } = useApp()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const target = safeRedirect(params.get("redirect"))

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", password: "", confirm: "", terms: false },
  })
  const password = useWatch({ control, name: "password" })

  if (user) return <Navigate to={target} replace />

  const onSubmit = async (v: Values) => {
    await new Promise((r) => setTimeout(r, 800))
    const res = createAccount({ name: v.name, email: v.email, password: v.password, phone: v.phone || undefined })
    if (!res.ok) {
      setError("email", { message: res.error }, { shouldFocus: true })
      return
    }
    toast.success(`Welcome to Aranya, ${v.name.split(" ")[0]}`, { description: "Your account is ready." })
    navigate(target, { replace: true })
  }

  const loginHref = params.get("redirect") ? `/login?redirect=${encodeURIComponent(target)}` : "/login"

  return (
    <AuthShell
      eyebrow="Create account"
      title="Keep a room on the ridge"
      description="One account for your bookings, spa times and dinner reservations."
      footer={
        <>
          Already have an account?{" "}
          <Link to={loginHref} className="font-semibold text-foreground underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup>
          <Field data-invalid={!!errors.name || undefined}>
            <FieldLabel htmlFor="reg-name">Full name</FieldLabel>
            <Input id="reg-name" autoComplete="name" placeholder="Aditi Deshmukh" className={INPUT_CLASS} aria-invalid={!!errors.name} {...register("name")} />
            <FieldError errors={[errors.name]} />
          </Field>

          <Field data-invalid={!!errors.email || undefined}>
            <FieldLabel htmlFor="reg-email">Email</FieldLabel>
            <Input id="reg-email" type="email" autoComplete="email" placeholder="name@example.com" className={INPUT_CLASS} aria-invalid={!!errors.email} {...register("email")} />
            <FieldError errors={[errors.email]} />
          </Field>

          <Field data-invalid={!!errors.phone || undefined}>
            <FieldLabel htmlFor="reg-phone">
              Mobile number <span className="font-normal text-muted-foreground">(optional)</span>
            </FieldLabel>
            <Input id="reg-phone" type="tel" autoComplete="tel" placeholder="+91 98221 46073" className={INPUT_CLASS} aria-invalid={!!errors.phone} {...register("phone")} />
            {errors.phone ? <FieldError errors={[errors.phone]} /> : <FieldDescription>For a WhatsApp message on the day you arrive.</FieldDescription>}
          </Field>

          <Field data-invalid={!!errors.password || undefined}>
            <FieldLabel htmlFor="reg-password">Password</FieldLabel>
            <PasswordInput id="reg-password" autoComplete="new-password" aria-invalid={!!errors.password} aria-describedby="reg-strength" {...register("password")} />
            <div id="reg-strength">
              <StrengthMeter value={password} />
            </div>
            <FieldError errors={[errors.password]} />
          </Field>

          <Field data-invalid={!!errors.confirm || undefined}>
            <FieldLabel htmlFor="reg-confirm">Confirm password</FieldLabel>
            <PasswordInput id="reg-confirm" autoComplete="new-password" aria-invalid={!!errors.confirm} {...register("confirm")} />
            <FieldError errors={[errors.confirm]} />
          </Field>

          <Controller
            control={control}
            name="terms"
            render={({ field }) => (
              <Field orientation="horizontal" data-invalid={!!errors.terms || undefined} className="items-start">
                <Checkbox
                  id="reg-terms"
                  ref={field.ref}
                  checked={field.value}
                  onCheckedChange={(v) => field.onChange(v === true)}
                  onBlur={field.onBlur}
                  aria-invalid={!!errors.terms}
                  className="mt-1"
                />
                <div className="flex flex-col gap-1">
                  <FieldLabel htmlFor="reg-terms" className="block font-normal leading-relaxed">
                    I agree to the{" "}
                    <Link to="/policies/terms" target="_blank" className="font-semibold underline underline-offset-4 hover:text-clay">
                      terms of stay
                    </Link>{" "}
                    and{" "}
                    <Link to="/policies/privacy" target="_blank" className="font-semibold underline underline-offset-4 hover:text-clay">
                      privacy policy
                    </Link>
                  </FieldLabel>
                  <FieldError errors={[errors.terms]} />
                </div>
              </Field>
            )}
          />

          <Button type="submit" size="lg" className={SUBMIT_CLASS} disabled={isSubmitting}>
            {isSubmitting ? <Spinner data-icon="inline-start" /> : null}
            {isSubmitting ? "Creating your account" : "Create account"}
            {!isSubmitting && <ArrowRight data-icon="inline-end" weight="bold" />}
          </Button>
        </FieldGroup>
      </form>
    </AuthShell>
  )
}
