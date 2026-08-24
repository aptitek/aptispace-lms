import { Welcome } from "../welcome/welcome";

export function meta() {
  return [
    { title: "Aptispace LMS" },
    { name: "description", content: "Plateforme d'apprentissage moderne sur Cloudflare Edge" },
  ];
}

export default function Home() {
  return <Welcome />;
}
