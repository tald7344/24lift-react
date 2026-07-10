import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.scss";
import Navbar from "./components/shared/Navbar";
import axios from "axios";
import { EndPoints } from "./constants/EndPoints";
import { getSession } from "./sessions.server";
import Logo from 'app/assets/icons/logo.png'

let mainToken: string;

export const links: Route.LinksFunction = () => [
  {
    rel: "preload",
    href: "app/assets/fonts/Poppins-Regular.ttf",
    as: "font",
    type: "font/ttf",
    crossOrigin: "anonymous"
  },
  {
    rel: "stylesheet",
    href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css",
    integrity: 'sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN',
    crossOrigin: 'anonymous'
  },
  {
    rel: "stylesheet",
    href: "https://stackpath.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css"            
  },
  { 
    rel: 'icon', 
    href: Logo, 
    type: "image/x-icon" 
  }
];

export const scripts = () => {
  [
    {
      rel: "stylesheet",
      href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css",
      integrity: 'sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN',
      crossOrigin: 'anonymous'
    },
  ]
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <Navbar />
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export async function loader({ params, request }: Route.LoaderArgs) {
  const session = await getSession(
    request.headers.get("Cookie")
  );
  console.log('session : ', session.get('token'));
  if (!mainToken) {
    const response = await axios(EndPoints.sourceAPI + EndPoints.mainToken, {
      method: 'POST',
      headers: {
        'Accept-Language': 'en-US'
      },
      data: {
        email: "fsitadmin@Lift24.net",
        password: "fsit@admin@Lift24",
      }
    });
    mainToken = response.data.data.token;
    session.set('token', mainToken);
  }
  
  return mainToken;
}

export default function App({ loaderData }: Route.ComponentProps) {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
