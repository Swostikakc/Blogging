$content = @"
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="border-b border-hairline px-6 py-20 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-mustard mb-4">
        Stories, ideas, and everything in between
      </p>
      <h1 className="font-display text-5xl md:text-6xl font-semibold text-ink leading-tight max-w-3xl mx-auto">
        Write what matters. <br /> Read what moves you.
      </h1>
      <p className="text-ink/60 max-w-xl mx-auto mt-6 text-lg">
        A quiet corner of the internet for people who still believe in the long-form word.
      </p>
      <div className="flex justify-center gap-4 mt-8">
        <Link
          to="/register"
          className="bg-ink text-paper px-6 py-3 rounded-sm font-mono text-sm hover:bg-mustard transition-colors"
        >
          Start Writing
        </Link>
        
          href="#featured"
          className="border border-ink text-ink px-6 py-3 rounded-sm font-mono text-sm hover:bg-ink hover:text-paper transition-colors"
        >
          Browse Stories
        </a>
      </div>
    </section>
  );
}
"@

Set-Content -Path "D:\blogging-platform\frontend\src\components\Hero.jsx" -Value $content -Encoding UTF8
Write-Host "Hero.jsx has been fixed."