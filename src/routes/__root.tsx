import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Lovable App" },
      {
        name: "description",
        content: "Interactive quiz to identify personal training needs for glute growth.",
      },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Lovable App" },
      {
        property: "og:description",
        content: "Interactive quiz to identify personal training needs for glute growth.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "Lovable App" },
      {
        name: "twitter:description",
        content: "Interactive quiz to identify personal training needs for glute growth.",
      },
      {
        property: "og:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ae0d6ce2-46f9-46be-b650-ffeca14f4325/id-preview-4fb46129--441ca772-a8e6-401c-ab32-9e8b9825313d.lovable.app-1778206600801.png",
      },
      {
        name: "twitter:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ae0d6ce2-46f9-46be-b650-ffeca14f4325/id-preview-4fb46129--441ca772-a8e6-401c-ab32-9e8b9825313d.lovable.app-1778206600801.png",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://connect.facebook.net" },
      { rel: "dns-prefetch", href: "https://www.facebook.com" },
      { rel: "dns-prefetch", href: "https://www.googletagmanager.com" },
      { rel: "dns-prefetch", href: "https://www.clarity.ms" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

const META_PIXEL_SCRIPT = `(function(){function l(){if(window.fbq)return;!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2495276150874187');
fbq('track', 'PageView');}
if(document.readyState==='complete'){setTimeout(function(){('requestIdleCallback' in window?requestIdleCallback(l,{timeout:2000}):l());},800);}
else{window.addEventListener('load',function(){setTimeout(function(){('requestIdleCallback' in window?requestIdleCallback(l,{timeout:2000}):l());},800);});}
})();`;

const GTM_SCRIPT = `(function(){function l(){window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=document.getElementsByTagName('script')[0],j=document.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=GTM-NCJBZZ4M';f.parentNode.insertBefore(j,f);}
if(document.readyState==='complete'){setTimeout(function(){('requestIdleCallback' in window?requestIdleCallback(l,{timeout:3000}):l());},1500);}
else{window.addEventListener('load',function(){setTimeout(function(){('requestIdleCallback' in window?requestIdleCallback(l,{timeout:3000}):l());},1500);});}
})();`;

const CLARITY_SCRIPT = `(function(){function l(){(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "x558ee8vs8");}
if(document.readyState==='complete'){setTimeout(function(){('requestIdleCallback' in window?requestIdleCallback(l,{timeout:5000}):l());},2500);}
else{window.addEventListener('load',function(){setTimeout(function(){('requestIdleCallback' in window?requestIdleCallback(l,{timeout:5000}):l());},2500);});}
})();`;

// Rastreamento Delta (Painel de Vendas do CRM): so no quiz da raiz; /desafio e /planilha ficam fora.
const RASTREIO_SCRIPT = `(function(){if(location.pathname!=='/')return;function l(){var s=document.createElement('script');s.async=true;s.src='https://crm.adeltasolucoes.com.br/rastreio.js';s.setAttribute('data-id','dfa6997522a848679177e8793d324a9a');document.head.appendChild(s);}
if(document.readyState==='complete'){l();}else{window.addEventListener('load',l);}
})();`;

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: GTM_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: META_PIXEL_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: CLARITY_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: RASTREIO_SCRIPT }} />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2495276150874187&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NCJBZZ4M"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
