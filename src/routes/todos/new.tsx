import { TodoForm } from '@/components/todo-form'
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from '@/components/ui/card'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/todos/new')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <div className="container">
            <Card>
                <CardHeader>
                    <CardTitle>Add Todo</CardTitle>
                    <CardDescription>
                        Add the todo
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <TodoForm />
                </CardContent>
            </Card>
        </div>
    )
}
