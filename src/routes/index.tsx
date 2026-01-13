import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { db } from '@/db'
import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { Link } from '@tanstack/react-router'
import { EditIcon, ListTodoIcon,PlusIcon, TrashIcon } from 'lucide-react'
import { Empty,EmptyContent,EmptyDescription,EmptyHeader,EmptyMedia,EmptyTitle } from '@/components/ui/empty'
import { Table,TableBody,TableCell,TableHead,TableHeader,TableRow } from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'


const serverLoader = createServerFn({
  method: 'GET',
}).handler(async () => {
  return db.query.todos.findMany()
})

export const Route = createFileRoute('/')({
  component: App,
  loader: () => serverLoader(),
})

function App() {
  const data = Route.useLoaderData()

  const completedCount = data.filter(todo => todo.isComplete).length;
  const totalCount = data.length;
  return (
    <div className="container min-h-screen space-y-8">
      <h1 className="text-3xl font-bold mb-4">Todo List</h1>
      <div className="flex justify-between items-center gap-4">
        <div className="space-y-2">
          <Badge variant="outline" className="text-muted-foreground">
            {completedCount} of {totalCount} completed
          </Badge>
        </div>
        <div>
          <Button size="sm" asChild>
            <Link to="/todos/new">
              <PlusIcon /> Add Todo
            </Link>
          </Button>
        </div>
      </div>
      <TodoListTable todos={data} />
    </div>
  )
}


function TodoListTable({
  todos
}: {
  todos: Array<{
    id: string
    name: string
    isComplete: boolean
    createdAt: Date
    updatedAt: Date
  }>
}) {
  if (todos.length === 0) {
    return (
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ListTodoIcon />
          </EmptyMedia>
          <EmptyTitle>No todos found</EmptyTitle>
          <EmptyDescription>Add your first todo to get started!</EmptyDescription>
          <EmptyContent>
            <Button asChild>
              <Link to="/todos/new">
                <PlusIcon /> Add Todo
              </Link>
            </Button>
          </EmptyContent>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableHead></TableHead>
        <TableHead>Task</TableHead>
        <TableHead>Created On</TableHead>
        <TableHead className="w-0"></TableHead>
      </TableHeader>
      <TableBody>
        {todos.map(todo => (
          <TodoTableRow key={todo.id} {...todo} />
        ))}
      </TableBody>
    </Table>
  )
}

function TodoTableRow({
  id,
  name,
  isComplete,
  createdAt
}: {
  id: string
  name: string
  isComplete: boolean
  createdAt: Date
}) {
  return <TableRow>
    <TableCell>
      <Checkbox checked={isComplete} />
    </TableCell>
    <TableCell className={cn(
      'font-medium',
      isComplete && 'text-muted-foreground line-through'
    )}>
      {name}
    </TableCell>
    <TableCell className={cn(
      'font-medium',
      isComplete && 'text-muted-foreground line-through'
    )}>
      {formatDate(createdAt)}
    </TableCell>
    <TableCell>
      <div className="flex items-center justify-end gap-1">
        <Button variant="ghost" size={"icon-sm"} asChild>
          <Link to="/todos/$id/edit" params={{ id }}>
            <EditIcon />
          </Link>
        </Button>
        <Button variant="ghost" className="text-destructive" size={"icon-sm"}>
          <TrashIcon />
        </Button>
      </div>
    </TableCell>
  </TableRow>
}

function formatDate(date: Date) {
  const formater = new Intl.DateTimeFormat(undefined, {
    dateStyle: "short"
  })
  return formater.format(date)
}
