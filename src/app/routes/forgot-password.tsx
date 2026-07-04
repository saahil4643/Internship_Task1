import * as React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/context/AuthContext'
import { forgotPasswordSchema, type ForgotPasswordInput } from '@/features/auth/schemas/auth'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/Card'

export default function ForgotPasswordPage() {
  const { forgotPassword } = useAuth()
  const [success, setSuccess] = React.useState<boolean>(false)
  const [apiError, setApiError] = React.useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  })

  const onSubmit = async (data: ForgotPasswordInput) => {
    try {
      setApiError(null)
      await forgotPassword(data.email)
      setSuccess(true)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      setApiError(message)
    }
  }

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-space-4 md:p-space-6">
      <Card className="w-full max-w-[480px] shadow-lg">
        <CardHeader className="text-center flex flex-col items-center">
          <div className="flex items-center gap-space-2 mb-space-2">
            <span className="w-8 h-8 rounded-md bg-brand-primary flex items-center justify-center text-neutral-0 font-semibold text-h2">
              Z
            </span>
            <span className="text-h1 font-bold text-neutral-900 tracking-tight">Z-Books</span>
          </div>
          <CardTitle className="text-h2 mt-space-1">Reset password</CardTitle>
          <p className="text-small text-neutral-500 mt-space-1">We'll send you a link to reset your account password</p>
        </CardHeader>
        <CardContent>
          {success ? (
            <div className="flex flex-col gap-space-4 text-center py-space-3">
              <div className="p-4 bg-success/10 border-l-4 border-success rounded-sm text-body text-success text-left">
                Check your inbox! We've sent password reset instructions if that email is associated with a registered account.
              </div>
              <Link to="/login">
                <Button variant="primary" className="w-full">
                  Return to Sign In
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-space-4 mt-space-2">
              {apiError && (
                <div className="p-3 bg-danger/10 border-l-4 border-danger rounded-sm text-small text-danger">
                  {apiError}
                </div>
              )}

              <Input
                label="Email Address"
                type="email"
                placeholder="you@company.com"
                error={errors.email?.message}
                {...register('email')}
              />

              <Button type="submit" variant="primary" isLoading={isSubmitting} className="w-full mt-space-2">
                Send Reset Link
              </Button>
            </form>
          )}

          {!success && (
            <div className="text-center mt-space-5 pt-space-4 border-t border-neutral-100">
              <Link to="/login" className="text-brand-primary hover:text-brand-primary-hover text-small font-medium">
                Back to Sign In
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
