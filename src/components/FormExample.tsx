import { useForm } from 'react-hook-form'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createUser, fetchUsers, type CreateUserPayload } from '../api/users'

export function FormExample() {
  const queryClient = useQueryClient()

  // ── TanStack Query: fetch existing users ────────────────────────────────
  const {
    data: users,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  })

  // ── TanStack Query: mutation to create a user ───────────────────────────
  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: (newUser) => {
      // Optimistically add the new user to the cache
      queryClient.setQueryData<typeof users>(['users'], (old) =>
        old ? [newUser, ...old] : [newUser],
      )
      reset()
    },
  })

  // ── React Hook Form ─────────────────────────────────────────────────────
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateUserPayload>({
    defaultValues: { name: '', email: '', phone: '', website: '' },
  })

  const onSubmit = (data: CreateUserPayload) => mutation.mutate(data)

  return (
    <div className="space-y-8">
      {/* ── Form Card ────────────────────────────────────────────────── */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-1">
          Add a New User
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          Validated with <strong>React Hook Form</strong>, submitted via{' '}
          <strong>TanStack Query</strong> mutation.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Jane Doe"
              className={`w-full rounded-lg border px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600 ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
              {...register('name', { required: 'Name is required' })}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="jane@example.com"
              className={`w-full rounded-lg border px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600 ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address',
                },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Phone
            </label>
            <input
              type="tel"
              placeholder="+1 (555) 000-0000"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600"
              {...register('phone')}
            />
          </div>

          {/* Website */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Website
            </label>
            <input
              type="url"
              placeholder="https://example.com"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600"
              {...register('website')}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting || mutation.isPending}
            className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {mutation.isPending ? 'Saving…' : 'Add User'}
          </button>

          {/* Mutation feedback */}
          {mutation.isSuccess && (
            <p className="text-sm text-green-600 dark:text-green-400 text-center">
              ✅ User <strong>{mutation.data.name}</strong> added successfully!
            </p>
          )}
          {mutation.isError && (
            <p className="text-sm text-red-500 text-center">
              ❌ {(mutation.error as Error).message}
            </p>
          )}
        </form>
      </div>

      {/* ── Users List ───────────────────────────────────────────────────── */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-1">
          Users
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          Fetched and cached with <strong>TanStack Query</strong>.
        </p>

        {isLoading && (
          <div className="flex items-center justify-center py-10 text-gray-400">
            <svg className="animate-spin h-6 w-6 mr-2" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Loading users…
          </div>
        )}

        {isError && (
          <p className="text-sm text-red-500 text-center py-6">
            Failed to load users. Check your network connection.
          </p>
        )}

        {users && (
          <ul className="divide-y divide-gray-100 dark:divide-gray-700">
            {users.map((user) => (
              <li key={user.id} className="py-4 flex items-start gap-4">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-300 font-bold text-sm">
                  {user.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">
                    {user.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {user.email}
                  </p>
                  {user.website && (
                    <p className="text-xs text-blue-500 truncate">{user.website}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
