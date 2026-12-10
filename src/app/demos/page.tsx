import { DemoPicker } from "./DemoPicker";

export const metadata = { title: "Demos · R. Karan", alternates: { canonical: "/demos" } };

export default function Demos() {
  return <section className="sheet subpage demo-page">
    <h1>Try a demo.</h1>
    <DemoPicker />
  </section>;
}
