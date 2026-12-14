import Button from "../ui/Button";

export default function ContactForm() {
  return (
    <form className="flex flex-col gap-9 flex-1 mt-8 xl:mt-0 max-w-3xl xl:max-w-none mx-auto w-full">
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your name"
          className="p-3 rounded-lg bg-medium-gray-500 text-white-500"
        />
      </div>
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          className="p-3 rounded-lg bg-medium-gray-500 text-white-500"
        />
      </div>
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          placeholder="Enter your message"
          className="h-40 p-3 rounded-lg bg-medium-gray-500 text-white-500"
        />
      </div>
      <Button type="submit" variant="medium" color="primary">
        Send Message
      </Button>
    </form>
  );
}
