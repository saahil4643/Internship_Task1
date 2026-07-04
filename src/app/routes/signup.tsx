import * as React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/features/auth/context/AuthContext'
import { signupSchema, type SignupInput } from '@/features/auth/schemas/auth'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/Card'

export default function SignupPage() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [apiError, setApiError] = React.useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      orgName: '',
      password: '',
    },
  })

  const onSubmit = async (data: SignupInput) => {
    try {
      setApiError(null)
      await signup(data.name, data.email, data.orgName)
      navigate('/dashboard', { replace: true })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error occurred during registration. Please try again.'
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
          <CardTitle className="text-h2 mt-space-1">Create organization</CardTitle>
          <p className="text-small text-neutral-500 mt-space-1">Start your 14-day free trial, no card required</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-space-4 mt-space-2">
            {apiError && (
              <div className="p-3 bg-danger/10 border-l-4 border-danger rounded-sm text-small text-danger">
                {apiError}
              </div>
            )}

            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              error={errors.name?.message}
              {...register('name')}
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="john@company.com"
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label="Company / Organization Name"
              type="text"
              placeholder="Acme Corporation"
              error={errors.orgName?.message}
              {...register('orgName')}
            />

            <Input
              label="Password"
              type="password"
              placeholder="At least 6 characters"
              error={errors.password?.message}
              {...register('password')}
            />

            <Button type="submit" variant="primary" isLoading={isSubmitting} className="w-full mt-space-2">
              Set Up Organization
            </Button>
          </form>

          <div className="text-center mt-space-5 pt-space-4 border-t border-neutral-100">
            <p className="text-small text-neutral-500">
              Already have an account?{' '}
              <Link to="/login" className="text-brand-primary hover:text-brand-primary-hover font-medium">
                Sign In
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
