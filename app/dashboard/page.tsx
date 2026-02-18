import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import BookmarkManager from "./BookmarkManager";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/login");
  }

  const { data: bookmarks } = await supabase
    .from("bookmarks")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <BookmarkManager
      user={user}
      initialBookmarks={bookmarks ?? []}
    />
  );
}