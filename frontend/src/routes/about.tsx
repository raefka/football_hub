import { createFileRoute } from "@tanstack/react-router";
import { UserStore } from "../../stores/UserStore";

export const Route = createFileRoute('/about')({
  component: About,
})

function About(){
    const {currentUser} = UserStore();
    return(
        <p>hello {currentUser.email}</p>
    )
}