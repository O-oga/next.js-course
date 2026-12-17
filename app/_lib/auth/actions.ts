"use server";

import { redirect } from "next/navigation";
import { auth } from "./server";

export async function signIn(formData: FormData) {
  const { error } = await auth.signIn.email({
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  });

  if (error){
    console.error(`Sign in failed: ${error.message}`);
    throw new Error(error.message);
  };

  redirect("/");
}

export async function signUp(formData: FormData) {
    const { error } = await auth.signUp.email({
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  });

  if (error){
    console.error(`Sign up failed: ${error.message}`);
    throw new Error(error.message);
  }

  redirect("/");
}