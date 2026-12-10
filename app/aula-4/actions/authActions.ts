// app/aula-4/actions/authActions.ts
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function sairAction() {
  const cookieStore = await cookies();
  cookieStore.delete("session_token");

  redirect("/aula-4/login");
}