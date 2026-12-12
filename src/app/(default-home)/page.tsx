import LocalizedHomePage from "../[locale]/page";

// The canonical English homepage is a real route, not middleware-dependent.
export default function HomePage() {
  return <LocalizedHomePage params={Promise.resolve({ locale: "en" })} />;
}
