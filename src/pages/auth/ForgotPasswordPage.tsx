import { useState } from "react"
import { Link } from "react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowLeft, EnvelopeSimpleOpen, PaperPlaneTilt } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { AuthShell } from "./AuthShell"
import { FLUID, INPUT_CLASS, SUBMIT_CLASS } from "./authShared"

const schema = z.object({
  email: z.string().trim().min(1, "Enter the email you used to sign up.").email("Enter an email like name@example.com."),
})
type Values = z.infer<typeof schema>

export default function ForgotPasswordPage() {
  const reduce = useReducedMotion()
  const [sentTo, setSentTo] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { email: "" } })

  const onSubmit = async (v: Values) => {
    await new Promise((r) => setTimeout(r, 1100))
    setSentTo(v.email)
  }

  const swap = {
    initial: reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(24px)", filter: "blur(8px)" },
    animate: { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" },
    exit: reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(-16px)", filter: "blur(8px)" },
    transition: { duration: 0.7, ease: FLUID },
  }

  return (
    <AuthShell
      eyebrow="Reset password"
      title="Find your way back in"
      description="Tell us the email on your account and we will send a link to set a new password."
      footer={
        <Link to="/login" className="inline-flex items-center gap-2 font-semibold text-foreground underline-offset-4 hover:underline">
          <ArrowLeft className="size-4" aria-hidden />
          Back to sign in
        </Link>
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        {sentTo ? (
          <motion.div key="sent" {...swap} className="flex flex-col gap-4 rounded-2xl border bg-card p-8" role="status">
            <motion.span
              className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground"
              initial={reduce ? false : { transform: "scale(0.6) rotate(-12deg)", opacity: 0 }}
              animate={{ transform: "scale(1) rotate(0deg)", opacity: 1 }}
              transition={{ type: "spring", duration: 0.7, bounce: 0.3, delay: 0.2 }}
            >
              <EnvelopeSimpleOpen className="size-6" aria-hidden />
            </motion.span>
            <h2 className="text-2xl font-semibold tracking-tight">Check your inbox</h2>
            <p className="text-muted-foreground">
              If an account exists for <span className="font-semibold break-all text-foreground">{sentTo}</span>, a reset
              link is on its way. It stays valid for 30 minutes.
            </p>
            <p className="text-sm text-muted-foreground">
              This is a demo, so no email is actually sent. You can create a new account instead.
            </p>
            <Button
              variant="outline"
              size="lg"
              className="h-12 rounded-full"
              onClick={() => {
                reset()
                setSentTo(null)
              }}
            >
              Use a different email
            </Button>
          </motion.div>
        ) : (
          <motion.form key="form" {...swap} noValidate onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Field data-invalid={!!errors.email || undefined}>
                <FieldLabel htmlFor="forgot-email">Email</FieldLabel>
                <Input
                  id="forgot-email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  className={INPUT_CLASS}
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
                {errors.email ? (
                  <FieldError errors={[errors.email]} />
                ) : (
                  <FieldDescription>We will never tell anyone whether an email has an account.</FieldDescription>
                )}
              </Field>
              <Button type="submit" size="lg" className={SUBMIT_CLASS} disabled={isSubmitting}>
                {isSubmitting ? <Spinner data-icon="inline-start" /> : <PaperPlaneTilt data-icon="inline-start" weight="bold" />}
                {isSubmitting ? "Sending link" : "Send reset link"}
              </Button>
            </FieldGroup>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthShell>
  )
}
