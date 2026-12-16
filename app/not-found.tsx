import Button from "./_components/ui/Button";

export default function NotFound() {
  return (
    <div className="px-6 md:px-10 lg:px-16 pt-6 md:pt-10 lg:pt-14">
      <h1 className="mb-12">404 - Page not found</h1>
      <p className="lead-text">
        Sorry, the page you are looking for does not exist.
      </p>
      <div className="flex gap-4 mt-6">
        <Button variant="medium" color="primary" href="/" width="fit">
          Go back home
        </Button>
        <Button variant="medium" color="tertiary" href="/projects" width="fit">
          See all projects
        </Button>
      </div>
    </div>
  );
}
