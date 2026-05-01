import { Button } from "@/components/ui/Button";

export default function SignInPage() {
  return (
    <div className="mx-auto max-w-md">
      <div className="glass-card space-y-3 p-6">
        <h1 className="text-xl font-semibold">Sign in to NakshaAI</h1>
        <Button className="w-full">Continue with Google</Button>
        <Button variant="ghost" className="w-full">
          Sign in with Magic Link
        </Button>
      </div>
    </div>
  );
}
