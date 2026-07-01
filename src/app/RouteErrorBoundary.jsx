import { isRouteErrorResponse, useRouteError } from "react-router";

import { ActionLink, SectionLabel } from "../components/ui/index.js";

export function RouteErrorBoundary() {
  const error = useRouteError();
  const heading = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : "Unexpected route error";

  return (
    <main id="main-content" className="route-error" tabIndex="-1">
      <section className="containerNarrow sectionSpacing surface" aria-labelledby="route-error-title">
        <SectionLabel>Route error</SectionLabel>
        <h1 id="route-error-title">{heading}</h1>
        <p>
          This temporary boundary is in place so later content and data routes can fail
          predictably during development.
        </p>
        <ActionLink variant="secondary" to="/">
          Return home
        </ActionLink>
      </section>
    </main>
  );
}
