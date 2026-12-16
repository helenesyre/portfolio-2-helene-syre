"use client";
import Button from "../ui/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "../../_lib/schema";
import { LoaderCircle, PartyPopper, Send } from "lucide-react";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });
  const onSubmit = async ({
    name,
    email,
    message,
  }: {
    name: string;
    email: string;
    message: string;
  }) => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("message", message);
    formData.append("access_key", process.env.NEXT_PUBLIC_ACCESS_KEY || "");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      // Reset the form fields
      document.querySelector("form")?.reset();
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-9 flex-1 mt-8 xl:mt-0 max-w-3xl xl:max-w-none mx-auto w-full"
    >
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your name"
          className="p-3 rounded-lg bg-medium-gray-500 text-white-500"
          {...register("name")}
        />
        {errors.name && (
          <p className="text-crimson-500">{errors.name.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          className="p-3 rounded-lg bg-medium-gray-500 text-white-500"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-crimson-500">{errors.email.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          placeholder="Enter your message"
          className="h-40 p-3 rounded-lg bg-medium-gray-500 text-white-500"
          {...register("message")}
        />
        {errors.message && (
          <p className="text-crimson-500">{errors.message.message}</p>
        )}
      </div>
      <Button type="submit" variant="medium" color="primary">
        Send message
        <Send size={20} strokeWidth={1.5} className="text-white-500" />
      </Button>
      {isSubmitting && (
        <div className="flex items-center gap-2 mx-auto p-6 bg-dark-gray-500 rounded-lg">
          <LoaderCircle
            size={24}
            strokeWidth={1.5}
            className="text-bluebell-500 animate-spin"
          />
          <p className="text-white-500">Sending ...</p>
        </div>
      )}
      {isSubmitSuccessful && (
        <div className="flex items-center gap-2 mx-auto p-6 bg-dark-gray-500 rounded-lg">
          <PartyPopper
            size={24}
            strokeWidth={1.5}
            className="text-bluebell-500"
          />
          <p className="text-white-500">Form submitted successfully.</p>
        </div>
      )}
    </form>
  );
}
