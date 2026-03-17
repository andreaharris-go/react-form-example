export interface User {
  id: number
  name: string
  email: string
  phone: string
  website: string
}

export interface CreateUserPayload {
  name: string
  email: string
  phone: string
  website: string
}

// Simulated API using JSONPlaceholder
export async function fetchUsers(): Promise<User[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  if (!res.ok) throw new Error('Failed to fetch users')
  return res.json()
}

export async function createUser(payload: CreateUserPayload): Promise<User> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed to create user')
  return res.json()
}
