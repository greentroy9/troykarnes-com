// The HALT Blog signup. One component, one endpoint, two looks:
// "default" is the original Tailwind styling used by the pages that have not
// been redesigned yet, "d3" is the redesign's .signup styling from site.css.
// The action, method and field name are shared, so the form keeps working
// whichever look a page asks for.
const ACTION = "https://haltblog.substack.com/api/v1/free?nojs=true";

export default function SubstackSubscribe({ className = "", variant = "default" }) {
  if (variant === "d3") {
    return (
      <form
        action={ACTION}
        method="post"
        target="_blank"
        className={`signup ${className}`.trim()}
      >
        <input
          type="email"
          name="email"
          placeholder="your@email.com"
          required
          aria-label="Email address"
        />
        <button type="submit">Subscribe</button>
      </form>
    );
  }

  return (
    <form
      action={ACTION}
      method="post"
      target="_blank"
      className={`flex flex-col sm:flex-row gap-2 ${className}`}
    >
      <input
        type="email"
        name="email"
        placeholder="your@email.com"
        required
        aria-label="Email address"
        className="flex-1 px-3 py-2 bg-background text-foreground border border-foreground/10 text-sm placeholder:text-foreground/40 focus:outline-none focus:border-accent"
      />
      <button
        type="submit"
        className="bg-accent text-background font-medium text-sm px-4 py-2 hover:bg-brand transition-colors"
      >
        Subscribe →
      </button>
    </form>
  );
}
