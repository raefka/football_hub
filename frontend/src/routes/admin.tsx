import { createFileRoute } from '@tanstack/react-router'
import { UserStore } from "../../stores/UserStore";


export const Route = createFileRoute('/admin')({
  component: RouteComponent,
})

function RouteComponent() {
    const {currentUser} = UserStore();
  return (
        <p>hello {currentUser.email} </p>
    )
}
