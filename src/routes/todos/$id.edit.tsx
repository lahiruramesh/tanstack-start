import { TodoForm } from '@/components/todo-form'
import { Card,CardHeader,CardTitle,CardDescription,CardContent } from '@/components/ui/card'
import { db } from '@/db'
import { todos } from '@/db/schema'
import { createFileRoute,notFound } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { eq } from 'drizzle-orm'

const loaderFn = createServerFn({ method: "GET" })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const todo = await db.query.todos.findFirst({
      where: eq(todos.id,data.id)
    })
    if (todo == null) throw notFound()

    return todo
  })


export const Route = createFileRoute('/todos/$id/edit')({
  component: RouteComponent,
  loader: ({ params }) => {
    return loaderFn({ data: params })
  }
})

function RouteComponent() {

  const todo = Route.useLoaderData()
  return (
    <div className="container">
      <Card>
        <CardHeader>
          <CardTitle>Edit Todo - {todo.name}</CardTitle>
          <CardDescription>
            Update Todo Details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TodoForm todo={todo} />
        </CardContent>
      </Card>
    </div>
  )
}
