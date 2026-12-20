import { redirect } from "next/navigation";

// Articles are coming soon: any old article link lands on the /articles poster.
export default function ArticlePage() {
  redirect("/articles");
}
