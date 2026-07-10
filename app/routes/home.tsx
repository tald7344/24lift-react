import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { commitSession, getSession } from "~/sessions.server";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}


export async function loader({ request }: Route.LoaderArgs) {
  const session = await getSession(
    request.headers.get('Cookie')
  );
  
  console.log('home session : ', await commitSession(session));
  return await commitSession(session);
}


export default function Home({ loaderData }) {
  console.log('loader : : : ', loaderData)
  return (
    <div>
      <Link to="/about">About Us</Link>
      <h1>Home</h1>
    </div>
  )
  // return <Welcome />;
}
