import { Button } from "@/components/ui/button";
import { mmToPt, APP_NAME, APP_VERSION } from "@printforge/shared";

export default function Home() {
  const testConversion = mmToPt(210);
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-primary">{APP_NAME}</h1>
        <p className="text-muted-foreground">v{APP_VERSION} — Professional Imposition &amp; PDF Tools</p>
      </div>
      <div className="flex gap-3">
        <Button>Get Started</Button>
        <Button variant="outline">Documentation</Button>
      </div>
      <p className="text-xs text-muted-foreground">A4 width = {testConversion.toFixed(2)} pt</p>
    </main>
  );
}
