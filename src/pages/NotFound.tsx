import { Link } from "react-router-dom";
import ProfileLayout from "./ProfileLayout";

export default function NotFound() {
  return <ProfileLayout>
    <section className="profile-entry">
      <h1>Page not found</h1>
      <p>This address doesn’t lead to a page on my website.</p>
      <Link to="/">Go to Paul’s homepage</Link>
    </section>
  </ProfileLayout>;
}
