import ContactSection from "../components/contact/contactSection";
import TopBar from "../components/layout/topBar";
import { usePageTitle } from "../lib/usePageTitle";

export default function Contact() {
  usePageTitle("Contact");

  return (
    <>
      <TopBar />
      <main>
        <ContactSection heading="h1" />
      </main>
    </>
  );
}
