import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="text-red-500 text-2xl font-bold">
      Hello World
    </div>
  )
}
