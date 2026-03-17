import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { FormExample } from './components/FormExample'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10 px-4">
        <div className="max-w-2xl mx-auto">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              React Hook Form + TanStack Query
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              A practical example using React 19, TailwindCSS, React Hook Form and TanStack Query
            </p>
          </header>
          <FormExample />
        </div>
      </div>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default App
