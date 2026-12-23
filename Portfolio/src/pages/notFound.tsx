import { Link } from "react-router-dom";
import TopBar from "../components/layout/topBar";
import { usePageTitle } from "../lib/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");

  return (
    <>
      <TopBar />
      <main className="band">
        <div className="wrap">
          <h1>Page not found</h1>
          <p className="page-intro">There’s nothing at this address.</p>
          <Link className="button" to="/">
            Go to the home page
          </Link>
        </div>
      </main>
    </>
  );
}
