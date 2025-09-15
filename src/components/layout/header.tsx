import { Globe } from 'lucide-react';

export default function Header() {
  return (
    <header className="p-4 border-b">
      <div className="container mx-auto flex items-center gap-3">
        <Globe className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-headline font-bold">TerraNova</h1>
      </div>
    </header>
  );
}
