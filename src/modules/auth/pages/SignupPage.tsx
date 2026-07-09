import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { signUp } from '@/engines/authentication-engine'

const schema = z
  .object({
    fullName: z.string().min(2, 'Escribe tu nombre completo'),
    email: z.string().email('Correo inválido'),
    password: z.string().min(6, 'Mínimo 6 caracteres'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  })

type FormValues = z.infer<typeof schema>

export function SignupPage() {
  const navigate = useNavigate()
  const [serverError, setServerError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    setServerError(null)
    try {
      await signUp(values.email, values.password, values.fullName)
      setSuccess(true)
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'No se pudo crear la cuenta.')
    }
  }

  if (success) {
    return (
      <div className="card p-5 text-center">
        <p className="text-sm text-paper mb-2">Revisa tu correo</p>
        <p className="text-xs text-muted">
          Te mandamos un enlace de confirmación. En cuanto confirmes, tu espacio financiero
          queda listo automáticamente — o te conectamos al de quien te invitó, si fue el caso.
        </p>
        <button
          onClick={() => navigate('/login')}
          className="mt-4 text-xs text-goldsoft hover:underline"
        >
          Volver a inicio de sesión
        </button>
      </div>
    )
  }

  return (
    <div className="card p-5">
      <p className="text-xs text-muted mb-4 font-mono uppercase tracking-wide">Crea tu cuenta</p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <label className="text-xs text-muted block mb-1">Nombre completo</label>
          <input
            type="text"
            {...register('fullName')}
            className="w-full bg-surface2 border border-hairline rounded-lg px-3 py-2 text-sm text-paper focus:outline-none focus:border-gold/50"
          />
          {errors.fullName && (
            <p className="text-xs text-coral mt-1">{errors.fullName.message}</p>
          )}
        </div>
        <div>
          <label className="text-xs text-muted block mb-1">Correo</label>
          <input
            type="email"
            {...register('email')}
            className="w-full bg-surface2 border border-hairline rounded-lg px-3 py-2 text-sm text-paper focus:outline-none focus:border-gold/50"
          />
          {errors.email && <p className="text-xs text-coral mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="text-xs text-muted block mb-1">Contraseña</label>
          <input
            type="password"
            {...register('password')}
            className="w-full bg-surface2 border border-hairline rounded-lg px-3 py-2 text-sm text-paper focus:outline-none focus:border-gold/50"
          />
          {errors.password && (
            <p className="text-xs text-coral mt-1">{errors.password.message}</p>
          )}
        </div>
        <div>
          <label className="text-xs text-muted block mb-1">Confirma tu contraseña</label>
          <input
            type="password"
            {...register('confirmPassword')}
            className="w-full bg-surface2 border border-hairline rounded-lg px-3 py-2 text-sm text-paper focus:outline-none focus:border-gold/50"
          />
          {errors.confirmPassword && (
            <p className="text-xs text-coral mt-1">{errors.confirmPassword.message}</p>
          )}
        </div>

        {serverError && <p className="text-xs text-coral">{serverError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full font-mono text-xs uppercase tracking-wide bg-gold/15 border border-gold/40 text-goldsoft px-4 py-2.5 rounded-lg hover:bg-gold/25 transition disabled:opacity-50"
        >
          {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
        </button>
      </form>
      <p className="text-center text-xs text-muted mt-4">
        ¿Ya tienes cuenta?{' '}
        <Link to="/login" className="text-goldsoft hover:underline">
          Inicia sesión
        </Link>
      </p>
    </div>
  )
}
