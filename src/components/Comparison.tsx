export const Comparison = () => (
  <section id="compare" className="py-24 px-4 bg-background">
    <div className="container mx-auto max-w-4xl text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">Looking for a Cakebrew alternative?</h2>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
        Cakebrew and WailBrew both offer a graphical interface for Homebrew. Cakebrew focuses on formula management;
        WailBrew also brings together casks, services, diagnostics and package discovery.
      </p>
      <p className="text-sm text-muted-foreground">
        Explore the projects and their current capabilities:{" "}
        <a className="text-primary underline underline-offset-2" href="https://github.com/brunophilipe/Cakebrew">
          Cakebrew on GitHub
        </a>{" "}
        ·{" "}
        <a className="text-primary underline underline-offset-2" href="https://github.com/wickenico/WailBrew">
          WailBrew on GitHub
        </a>
      </p>
    </div>
  </section>
);
