"use server"

// In a real application, you would use a database here.
// This is a simple in-memory simulation for demonstration purposes.
const users: { id: string; email: string; password: string; name: string }[] = []
let nextUserId = 1

export async function signUp(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!name || !email || !password) {
    return { success: false, message: "All fields are required." }
  }

  if (users.some((user) => user.email === email)) {
    return { success: false, message: "Email already registered." }
  }

  const newUser = { id: String(nextUserId++), name, email, password }
  users.push(newUser)

  console.log("New user registered:", newUser)
  return {
    success: true,
    message: "Registration successful!",
    user: { id: newUser.id, email: newUser.email, name: newUser.name },
  }
}

export async function signIn(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!email || !password) {
    return { success: false, message: "Email and password are required." }
  }

  const user = users.find((u) => u.email === email && u.password === password)

  if (!user) {
    return { success: false, message: "Invalid email or password." }
  }

  console.log("User signed in:", user.email)
  return { success: true, message: "Sign in successful!", user: { id: user.id, email: user.email, name: user.name } }
}
