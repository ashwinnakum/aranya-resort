import { Link, Navigate, useNavigate, useSearchParams } from "react-router"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, WarningCircle } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { useApp } from "@/state/AppState"
import { AuthShell } from "./AuthShell"
import { PasswordInput } from "./PasswordInput"
import { FLUID, INPUT_CLASS, SUBMIT_CLASS, safeRedirect } from "./authShared"

const schema = z.object({
  email: z.string().trim().min(1, "Enter your email address.").email("Enter an email like name@example.com."),
  password: z.string().min(1, "Enter your password."),
  remember: z.boolean(),
})
type Values = z.infer<typeof schema>

export default function LoginPage() {
  const { user, login } = useApp()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const target = safeRedirect(params.get("redirect"))

  const {
    register,
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", remember: true },
  })

  if (user) return <Navigate to={target} replace />

  const onSubmit = async (values: Values) => {
    // A short pause so the pending state reads as a real request.
    await new Promise((r) => setTimeout(r, 700))
    const res = login(values.email, values.password)
    if (!res.ok) {
      setError("root", { message: res.error })
      return
    }
    toast.success("Welcome back", { description: "You are signed in." })
    navigate(target, { replace: true })
  }

  const registerHref = params.get("redirect") ? `/register?redirect=${encodeURIComponent(target)}` : "/register"

  return (
    <AuthShell
      eyebrow="Sign in"
      title="Welcome back to the ridge"
      description="Sign in to see your bookings, change dates and plan your next stay."
      footer={
        <>
          New to Aranya?{" "}
          <Link to={registerHref} className="font-semibold text-foreground underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form noValidate onSubmit={handleSubmit(onSubmit)} onChange={() => errors.root && clearErrors("root")}>
        <FieldGroup>
          <AnimatePresence initial={false}>
            {errors.root && (
              <motion.div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                initial={{ opacity: 0, transform: "translateY(-8px)" }}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: FLUID }}
              >
                <WarningCircle className="mt-1 size-4 shrink-0" weight="bold" aria-hidden />
                {errors.root.message}
              </motion.div>
            )}
          </AnimatePresence>

          <Field data-invalid={!!errors.email || undefined}>
            <FieldLabel htmlFor="login-email">Email</FieldLabel>
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              className={INPUT_CLASS}
              aria-invalid={!!errors.email}
              {...register("email")}
            />
            <FieldError errors={[errors.email]} />
          </Field>

          <Field data-invalid={!!errors.password || undefined}>
            <div className="flex items-center justify-between gap-4">
              <FieldLabel htmlFor="login-password">Password</FieldLabel>
              <Link
                to="/forgot-password"
                className="rounded text-sm font-semibold text-clay underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                Forgot password?
              </Link>
            </div>
            <PasswordInput
              id="login-password"
              autoComplete="current-password"
              aria-invalid={!!errors.password}
              {...register("password")}
            />
            <FieldError errors={[errors.password]} />
          </Field>

          <Controller
            control={control}
            name="remember"
            render={({ field }) => (
              <Field orientation="horizontal">
                <Checkbox
                  id="login-remember"
                  checked={field.value}
                  onCheckedChange={(v) => field.onChange(v === true)}
                />
                <FieldLabel htmlFor="login-remember" className="font-normal">
                  Keep me signed in on this device
                </FieldLabel>
              </Field>
            )}
          />

          <Button type="submit" size="lg" className={SUBMIT_CLASS} disabled={isSubmitting}>
            {isSubmitting ? <Spinner data-icon="inline-start" /> : null}
            {isSubmitting ? "Signing in" : "Sign in"}
            {!isSubmitting && <ArrowRight data-icon="inline-end" weight="bold" />}
          </Button>
        </FieldGroup>
      </form>
    </AuthShell>
  )
}
