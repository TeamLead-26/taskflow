import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { Alert } from '../components/feedback/Alert'
import { AuthLayout } from '../components/layout/AuthLayout'
import { Button } from '../components/ui/Button'
import { PasswordField } from '../components/ui/PasswordField'
import { TextField } from '../components/ui/TextField'
import { getRequestAccessFeedback, type Feedback } from '../lib/auth-messages'
import { isApiError } from '../lib/api-error'
import { paths } from '../routes/paths'
import { requestAccessSchema, type RequestAccessFormValues } from '../schemas/auth.schema'
import { authService } from '../services'

// - Handles new account access requests.

export default function RequestAccessPage() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RequestAccessFormValues>({
    resolver: zodResolver(requestAccessSchema),
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
  })

//   - handleSubmit validates the form before submission.
  const onSubmit = handleSubmit(async (values) => {
    setFeedback(null)
    try {
    // - authService.requestAccess sends the request.  
      await authService.requestAccess({ fullName: values.fullName, email: values.email, password: values.password })
      setSubmittedEmail(values.email)
    } catch (error) {
      if (isApiError(error) && error.code === 'EMAIL_ALREADY_EXISTS') {
        setError('email', { message: 'This email already has an account or a pending request.' })
        return
      }
      setFeedback(getRequestAccessFeedback(error))
    }
  })

  // ASSUMPTION: the Figma "Pending Approval" screen replaces this panel once we have its design.
  if (submittedEmail) {
    return (
      <AuthLayout title="Request sent" subtitle="Your account is waiting for approval.">
        <div className="space-y-4">
          <Alert variant="success">
            We saved your request for {submittedEmail}. A Team Lead needs to approve it before you can sign in.
          </Alert>
          <Link to={paths.login} className="inline-block font-medium text-primary underline">
            Back to sign in
          </Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Request access"
      subtitle="Ask your Team Lead to approve your account."
      footer={
        <p>
          Already approved?{' '}
          <Link to={paths.login} className="font-medium text-primary underline">
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {feedback && <Alert variant={feedback.variant}>{feedback.message}</Alert>}

        <TextField
          label="Full name"
          placeholder="Your full name"
          autoComplete="name"
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        <TextField
          label="Work email"
          type="email"
          placeholder="name@company.com"
          autoComplete="email"
          inputMode="email"
          error={errors.email?.message}
          {...register('email')}
        />

        <PasswordField
          label="Password"
          placeholder="Create a password"
          hint="Use at least 8 characters."
          autoComplete="new-password"
          error={errors.password?.message}
          {...register('password')}
        />

        <PasswordField
          label="Confirm password"
          placeholder="Repeat your password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <Button type="submit" loading={isSubmitting} className="w-full">
          Request access
        </Button>
      </form>
    </AuthLayout>
  )
}
