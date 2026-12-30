import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { Alert } from '../components/feedback/Alert'
import { AuthLayout } from '../components/layout/AuthLayout'
import { Button } from '../components/ui/Button'
import { PasswordField } from '../components/ui/PasswordField'
import { TextField } from '../components/ui/TextField'
import { useAuthActions } from '../hooks/useAuth'
import { getLoginFeedback, type Feedback } from '../lib/auth-messages'
import { paths } from '../routes/paths'
import { loginSchema, type LoginFormValues } from '../schemas/auth.schema'

// - Handles user authentication.

export default function LoginPage() {
  const { login } = useAuthActions()
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  // On success the auth state changes and GuestRoute redirects, so nothing else happens here.
//   - handleSubmit validates the form before login.
// - getLoginFeedback converts errors into user-friendly messages.
  const onSubmit = handleSubmit(async (values) => {
    setFeedback(null)
    try {
      await login(values)
    } catch (error) {
      setFeedback(getLoginFeedback(error))
    }
  })

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue to your workspace."
      footer={
        <>
          <p>
            Don’t have an account?{' '}
            <Link to={paths.requestAccess} className="font-medium text-primary underline">
              Request access
            </Link>
          </p>
          <p className="text-muted-strong">New accounts require Team Lead approval before access is granted.</p>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {feedback && <Alert variant={feedback.variant}>{feedback.message}</Alert>}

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
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />

        <Button type="submit" loading={isSubmitting} className="w-full">
          Sign in
        </Button>
      </form>
    </AuthLayout>
  )
}
