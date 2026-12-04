"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function setMessageStatus(
  id: string,
  status: "unread" | "read" | "replied",
) {
  const supabase = await createClient();
  await supabase.from("contact_messages").update({ status }).eq("id", id);
  revalidatePath("/admin/messages");
}

export async function deleteMessage(id: string) {
  const supabase = await createClient();
  // Sans la policy RLS de 0011_contact_message_delete.sql, la suppression
  // ne renvoie ni erreur ni ligne : on le détecte pour prévenir l'admin.
  const { data, error } = await supabase
    .from("contact_messages")
    .delete()
    .eq("id", id)
    .select("id");
  revalidatePath("/admin/messages");
  if (error || !data || data.length === 0) {
    redirect("/admin/messages?error=delete");
  }
}
