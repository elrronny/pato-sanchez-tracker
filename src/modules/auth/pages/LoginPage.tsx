import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { signIn } from '@/engines/authentication-engine'

const schema = z.object({
  email: z.string().email('Correo inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
})

type FormValues = z.infer<typeof schema>

export function LoginPage() {
  const navigate = useNavigate()
  const [serverError, setServerError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    setServerError(null)
    try {
      await signIn(values.email, values.password)
      navigate('/')
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'No se pudo iniciar sesión.')
    }
  }

  return (
    <div className="card p-5">
      <p className="text-xs text-muted mb-4 font-mono uppercase tracking-wide">Inicia sesión</p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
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

        {serverError && <p className="text-xs text-coral">{serverError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full font-mono text-xs uppercase tracking-wide bg-gold/15 border border-gold/40 text-goldsoft px-4 py-2.5 rounded-lg hover:bg-gold/25 transition disabled:opacity-50"
        >
          {isSubmitting ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
      <p className="text-center text-xs text-muted mt-4">
        ¿Primera vez aquí?{' '}
        <Link to="/signup" className="text-goldsoft hover:underline">
          Crea tu cuenta
        </Link>
      </p>
    </div>
  )
}
