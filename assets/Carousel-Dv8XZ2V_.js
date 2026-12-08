import{r,j as t}from"./react-Dveocc_N.js";function L({ariaLabel:h,children:m,slidesPerView:l=2.3,gap:o=12,showArrows:i=!0,variant:c="default",className:x=""}){const d=r.Children.toArray(m),f=d.length,s=r.useRef(null),[p,v]=r.useState(!1),[w,g]=r.useState(!0),a=()=>{const e=s.current;e&&(v(e.scrollLeft>4),g(e.scrollLeft+e.clientWidth<e.scrollWidth-4))};r.useEffect(()=>{const e=s.current;if(!e)return;a(),e.addEventListener("scroll",a,{passive:!0});const n=new ResizeObserver(a);return n.observe(e),()=>{e.removeEventListener("scroll",a),n.disconnect()}},[f]);function u(e){const n=s.current;if(!n)return;const k=n.clientWidth/l;n.scrollBy({left:e*(k+o),behavior:"smooth"})}function b(){u(-1)}function j(){u(1)}const y={columnGap:`${o}px`,scrollSnapType:"x mandatory",scrollPaddingLeft:"16px",paddingLeft:"16px",paddingRight:"16px"};return t.jsxs("div",{className:`relative ${x}`,"aria-label":h,children:[t.jsx("div",{ref:s,className:`
          -mx-4 flex snap-x snap-mandatory items-stretch overflow-x-auto overscroll-x-contain scrollbar-hide
          md:mx-0 md:snap-none md:overflow-hidden md:px-0
        `,style:{...y,WebkitOverflowScrolling:"touch"},children:d.map((e,n)=>t.jsx("div",{className:"flex shrink-0 snap-start items-stretch overflow-hidden",style:{width:`calc((100vw - 32px - ${(l-1)*o+(l-1)*0}px) / ${l})`,maxWidth:"12rem"},children:t.jsx("div",{className:"flex h-full w-full max-w-full items-stretch",children:e})},n))}),i&&c==="default"&&p&&t.jsx("button",{type:"button","aria-label":"Anterior",onClick:b,className:`
            absolute left-2 top-1/2 z-20 hidden h-10 w-10
            -translate-y-1/2 items-center justify-center
            rounded-full bg-white text-slate-900 shadow-lg ring-1 ring-slate-200
            transition active:scale-95 active:bg-slate-50
            md:inline-flex md:left-3 md:h-11 md:w-11
          `,children:t.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.5,className:"h-5 w-5","aria-hidden":"true",children:t.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M15.75 19.5 8.25 12l7.5-7.5"})})}),i&&c==="default"&&w&&t.jsx("button",{type:"button","aria-label":"Siguiente",onClick:j,className:`
            absolute right-2 top-1/2 z-20 hidden h-10 w-10
            -translate-y-1/2 items-center justify-center
            rounded-full bg-white text-slate-900 shadow-lg ring-1 ring-slate-200
            transition active:scale-95 active:bg-slate-50
            md:inline-flex md:right-3 md:h-11 md:w-11
          `,children:t.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.5,className:"h-5 w-5","aria-hidden":"true",children:t.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"m8.25 4.5 7.5 7.5-7.5 7.5"})})})]})}export{L as C};
