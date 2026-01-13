import { FormEvent,useRef,useState } from "react"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { createServerFn,useServerFn } from "@tanstack/react-start"
import { z } from "zod"
import { todos } from "@/db/schema"
import { db } from "@/db"
import { redirect } from "@tanstack/react-router"
import { PlusIcon } from "lucide-react"
import { eq } from "drizzle-orm"

const addTodo = createServerFn({
    method: "POST"
}).inputValidator(z.object({
    name: z.string().min(2)
})).handler(async ({ data }) => {
    await db.insert(todos).values({
        ...data,
        isComplete: false
    })
    throw redirect({ to: '/' })
})

const updateTodo = createServerFn({
    method: "POST"
}).inputValidator(z.object({
    name: z.string().min(2),
    id: z.string()
})).handler(async ({ data }) => {
    await db.update(todos).set(data).where(eq(
        todos.id,data.id
    ))
    throw redirect({ to: '/' })
})


export function TodoForm({ todo }: {
    todo?: {
        name: string
        id: string
    }
}) {
    const nameRef = useRef<HTMLInputElement>(null)
    const [isLoading,setLoading] = useState(false)
    const addTodoFn = useServerFn(addTodo)
    const updateTodoFn = useServerFn(updateTodo)

    async function handleSubmit(e: FormEvent) {
        e.preventDefault()
        setLoading(true)
        const name = nameRef.current?.value || ""
        if (name === "") return
        if (todo === undefined) {
            await addTodoFn({
                data: { name }
            })
        } else {
            await updateTodoFn({ data: { name,id: todo.id } })
        }
        setLoading(false)
    }

    return (
        <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
                autoFocus
                ref={nameRef}
                placeholder="Enter your todo"
                className="flex-1"
                aria-label="Name"
                defaultValue={todo?.name}
            />
            <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Loading' : ''}
                {todo == null ? (
                    <><PlusIcon /> Add</>
                ) : (
                    'Update'
                )}
            </Button>
        </form>
    )
}