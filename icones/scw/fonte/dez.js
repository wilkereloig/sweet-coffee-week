// c = cor (corpo) · e = escuro (peça forte do objeto) · s = traço
window.DEZ={
loja:{cor:'ciano',nome:'Loja',svg:`
<path class="e parede" d="M10 10H38C39.8 22 40 34 39.4 40.2C39.2 42.4 37.4 44 35.2 44H12.8C10.6 44 8.8 42.4 8.6 40.2C8 34 8.2 22 10 10Z"/>
<path class="c porta" d="M14 44V36.2A4.6 4.6 0 0 1 23.2 36.2V44Z"/>
<rect class="c janela" x="27" y="31.4" width="8" height="7.4" rx="2.2"/>
<g class="toldo"><path class="c" d="M12 5C20 4.1 28 4.1 36 5C38.2 5.2 39.8 6.5 40.7 8.5L44.4 17.4C44.8 18.4 45 19.4 45 20.4A7 6.6 0 0 1 31 20.4A7 6.6 0 0 1 17 20.4A7 6.6 0 0 1 3 20.4C3 19.4 3.2 18.4 3.6 17.4L7.3 8.5C8.2 6.5 9.8 5.2 12 5Z"/>
<path class="e" d="M18.6 4.55L20.9 4.45L18.2 20.8Q17 21.6 15.8 20.8ZM29.4 4.55L27.1 4.45L29.8 20.8Q31 21.6 32.2 20.8Z"/></g>`},
cafe:{cor:'laranja',nome:'Café',svg:`
<path class="se medio vapor v1" pathLength="1" d="M14.6 13.4C10.8 9.6 18.2 6.8 14.6 2.6"/><path class="se medio vapor v2" pathLength="1" d="M24.6 13.4C20.8 9.6 28.2 6.8 24.6 2.6"/>
<path class="e pires" d="M8 38H32C34 38 35 39 35 40.5C35 43 33 44.5 30.5 44.5H9.5C7 44.5 5 43 5 40.5C5 39 6 38 8 38Z"/>
<g class="xic"><path class="sc" d="M34 23.5H37.6A4.9 4.9 0 0 1 37.6 33.3H31.5"/>
<path class="c" d="M4 22.4C4 18.6 11 16.8 20 16.8S36 18.6 36 22.4C36 32 31.4 39 24.4 39H15.6C8.6 39 4 32 4 22.4Z"/>
<ellipse class="e cafe" cx="20" cy="22.3" rx="11.6" ry="2.7"/></g>`},
cupcake:{cor:'magenta',nome:'Cupcake',svg:`
<path class="e forma" d="M9 26H39L36.4 40.6C35.9 43.2 33.8 45 31.2 45H16.8C14.2 45 12.1 43.2 11.6 40.6Z"/>
<path class="sc fino" d="M19.4 34.4L20.2 40M28.6 34.4L27.8 40"/>
<g class="cob"><path class="c" d="M24 9C31 9 35 12.4 35.8 17C40.6 17.3 44 20.6 44 25A5 5.4 0 0 1 34 25A5 5.4 0 0 1 24 25A5 5.4 0 0 1 14 25A5 5.4 0 0 1 4 25C4 20.6 7.4 17.3 12.2 17C13 12.4 17 9 24 9Z"/>
<path class="se fino conf f1" d="M15.6 20.4L17.4 22.2"/><path class="se fino conf f2" d="M24.6 19.4L27 18.4"/><path class="se fino conf f3" d="M33.2 22.4L34.6 24.4"/></g>
<circle class="e cereja" cx="24" cy="7.6" r="4.6"/>`},
coxinha:{cor:'amarelo',nome:'Coxinha',svg:`
<defs><clipPath id="cx-c-ID"><path d="M24 2.6C25.5 2.6 26.4 3.7 26.9 5.4C28.6 11.4 41.6 19.6 41.6 31.6C41.6 38.6 36.6 42.4 30.4 42.4H17.6C11.4 42.4 6.4 38.6 6.4 31.6C6.4 19.6 19.4 11.4 21.1 5.4C21.6 3.7 22.5 2.6 24 2.6Z"/></clipPath><mask id="cx-m-ID" maskUnits="userSpaceOnUse" x="-4" y="-4" width="56" height="56"><rect x="-4" y="-4" width="56" height="56" fill="#fff"/><g class="m1"><circle cx="39.6" cy="19" r="7"/></g><g class="m2"><circle cx="45" cy="29.4" r="6.6"/></g></mask></defs>
<path class="c mig" d="M37.6 31h.01"/><path class="se fino mig" d="M34.6 27h.01"/><path class="c mig" d="M40 28h.01"/>
<path class="e" d="M7 39.6H41C43.2 39.6 44.6 40.6 44.3 42.2C44 44.2 42.2 45.4 40 45.4H8C5.8 45.4 4 44.2 3.7 42.2C3.4 40.6 4.8 39.6 7 39.6Z"/><g class="cox"><g mask="url(#cx-m-ID)"><path class="c" d="M24 2.6C25.5 2.6 26.4 3.7 26.9 5.4C28.6 11.4 41.6 19.6 41.6 31.6C41.6 38.6 36.6 42.4 30.4 42.4H17.6C11.4 42.4 6.4 38.6 6.4 31.6C6.4 19.6 19.4 11.4 21.1 5.4C21.6 3.7 22.5 2.6 24 2.6Z"/><g clip-path="url(#cx-c-ID)"><g class="m1"><circle class="e" cx="39.6" cy="19" r="12"/></g><g class="m2"><circle class="e" cx="45" cy="29.4" r="11.6"/></g></g></g>
<path class="se fino" d="M20.6 18.4L21.8 16.6M14.4 28.6L15.4 26.8M21.4 32.6L23.4 33.4"/></g>`},
gelada:{cor:'ciano',nome:'Bebida gelada',svg:`
<path class="se canudo" d="M23.5 15L26.9 6.4C27.4 4.9 28.4 4.2 30 4.2H35"/>
<path class="c copo" d="M9.6 14H38.4C37.6 23 36.6 32 35.4 40.3C35 43.1 32.9 45 30.2 45H17.8C15.1 45 13 43.1 12.6 40.3C11.4 32 10.4 23 9.6 14Z"/>
<g transform="rotate(-12 19.7 27.1)"><rect class="e gelo g1" x="15.2" y="22.6" width="9" height="9" rx="2.6"/></g><g transform="rotate(14 28.5 34.9)"><rect class="e gelo g2" x="24" y="30.4" width="9" height="9" rx="2.6"/></g>
<rect class="e borda" x="6.5" y="12" width="35" height="6" rx="3"/>`},
carta:{cor:'magenta',nome:'Contato',svg:`
<path class="e abaB" d="M11 10H37C40.5 10 43.2 12.3 43.8 15.5L27 28.6C25.2 30 22.8 30 21 28.6L4.2 15.5C4.8 12.3 7.5 10 11 10Z"/>
<path class="e" d="M11 10H37C40.8 10 43.4 13 43.4 17V32H4.6V17C4.6 13 7.2 10 11 10Z"/>
<g class="folha"><rect class="c" x="10" y="13" width="28" height="27" rx="4"/><path class="se fino" d="M17 19H31M17 24.6H26"/></g>
<path class="c" d="M4.2 15.5L21 28.6C22.8 30 25.2 30 27 28.6L43.8 15.5C44.1 19 44.2 26 43.8 34.6C43.6 38.4 40.8 41 37 41.2C28 41.7 20 41.7 11 41.2C7.2 41 4.4 38.4 4.2 34.6C3.8 26 3.9 19 4.2 15.5Z"/>
<path class="se fino" d="M7.4 18L21 28.6C22.8 30 25.2 30 27 28.6L40.6 18"/>
<path class="e abaF" d="M11 10H37C40.5 10 43.2 12.3 43.8 15.5L27 28.6C25.2 30 22.8 30 21 28.6L4.2 15.5C4.8 12.3 7.5 10 11 10Z"/>`},
mapa:{cor:'ciano',nome:'Rota da Doçura',svg:`
<path class="c folhas" d="M6.6 13.6L15.4 10.4Q17 9.8 18.6 10.4L29.4 14.4Q31 15 32.6 14.4L39.4 11.9C41.8 11 44 12.6 44 15.1V36.4C44 38.2 43 39.6 41.4 40.2L32.6 43.4Q31 44 29.4 43.4L18.6 39.4Q17 38.8 15.4 39.4L8.6 41.9C6.2 42.8 4 41.2 4 38.7V17.4C4 15.6 5 14.2 6.6 13.6Z"/>
<path class="se passo p1" d="M9.6 34L10.8 32"/><path class="se passo p2" d="M16.4 30.8L18.6 32"/><path class="se passo p3" d="M24 33.6L26.4 32.8"/>
<g class="pino"><path class="e" d="M33 27.6C29 22 24.6 17.6 24.6 11.8A8.4 8.4 0 0 1 41.4 11.8C41.4 17.6 37 22 33 27.6Z"/><circle class="c" cx="33" cy="11.8" r="3.1"/></g>`},
trofeu:{cor:'amarelo',nome:'Sweet Awards',svg:`
<g class="brilhos"><path class="se fino b1" d="M5 5L3 2.6"/><path class="se fino b2" d="M24 1V-2"/><path class="se fino b3" d="M43 5L45 2.6"/></g>
<g class="taca"><path class="se" d="M12 10H8.4C6 10 4.4 11.9 4.9 14.2C5.8 18.4 8.6 21 13 21.6M36 10H39.6C42 10 43.6 11.9 43.1 14.2C42.2 18.4 39.4 21 35 21.6"/>
<path class="c" d="M20.6 28H27.4V38H20.6Z"/>
<path class="c" d="M13 5C20 4.2 28 4.2 35 5C36.8 5.2 38 6.4 38 8.2V16C38 25.4 32 31.4 24 31.4S10 25.4 10 16V8.2C10 6.4 11.2 5.2 13 5Z"/>
<path class="e est" stroke-linejoin="round" d="M24.00 10.00L25.94 14.33L30.66 14.84L27.14 18.02L28.11 22.66L24.00 20.30L19.89 22.66L20.86 18.02L17.34 14.84L22.06 14.33Z"/>
<path class="e" d="M16 36.4H32C34.4 36.4 36.2 38 36.6 40.4L36.8 41.8C37.1 43.6 35.9 45 34.1 45H13.9C12.1 45 10.9 43.6 11.2 41.8L11.4 40.4C11.8 38 13.6 36.4 16 36.4Z"/></g>`},
megafone:{cor:'laranja',nome:'Apoiar',svg:`
<g transform="rotate(-10 20 24)"><g class="mega"><path class="e" d="M9.6 30H18.6L21 40.4C21.5 42.7 20 44.6 17.7 44.6H16C14.2 44.6 12.9 43.6 12.4 41.9Z"/>
<path class="c" d="M12 16.6C19 16.4 26 12.4 30.4 7.4C32.6 5 36 6.4 36 9.8V37.2C36 40.6 32.6 42 30.4 39.6C26 34.6 19 31.6 12 31.4Z"/>
<path class="e" d="M14 16.5V31.5H10.4C6 31.5 3 28.2 3 24S6 16.5 10.4 16.5Z"/></g>
<path class="se som s1" d="M40.4 14.6L43.6 12.4"/><path class="se som s2" d="M41.6 23.5H45.4"/><path class="se som s3" d="M40.4 32.4L43.6 34.6"/></g>`},
presente:{cor:'magenta',nome:'Sweet Gift',svg:`
<path class="e estrelinha" d="M24 14C24.8 18.4 26.6 20.2 31 21C26.6 21.8 24.8 23.6 24 28C23.2 23.6 21.4 21.8 17 21C21.4 20.2 23.2 18.4 24 14Z"/>
<path class="c" d="M8.4 23H39.6C40.1 28.6 40 34 39.3 39.3C38.9 42.4 36.6 44.4 33.5 44.6C27 45.1 21 45.1 14.5 44.6C11.4 44.4 9.1 42.4 8.7 39.3C8 34 7.9 28.6 8.4 23Z"/><path class="e" d="M20.6 23H27.4V45H20.6Z"/>
<g class="tampa"><path class="sc laco" d="M24 14.6C21.6 8 16.4 3.4 12.8 5.4C9 7.6 12.4 14 24 14.6ZM24 14.6C26.4 8 31.6 3.4 35.2 5.4C39 7.6 35.6 14 24 14.6Z"/>
<path class="e" d="M9 14.4C19 13.7 29 13.7 39 14.4C42 14.6 44 16.4 44 19.4V21C44 23.8 42.2 25.6 39.4 25.8C29 26.4 19 26.4 8.6 25.8C5.8 25.6 4 23.8 4 21V19.4C4 16.4 6 14.6 9 14.4Z"/><path class="c" d="M20.6 13.2H27.4V26.3H20.6Z"/></g>`}
};
