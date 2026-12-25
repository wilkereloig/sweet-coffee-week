// A cadeira vazia de Quero participar: encosto de café, com a forma do selo no meio. Vai para a página em imagem
// (scripts/animacoes/quadros-cadeiras.mjs), uma por porta: a página põe cada uma atrás da mesa, na frente do seu lugar.
// Desenhada de -170 a 170 na largura e de -210 (alto) a 200 (onde a mesa corta).
function cadeiraHero(pai, cor, miolo) {
  const g = G1(pai);
  V(g, 'M-126 126C-46 112 46 112 126 126V158C46 144 -46 144 -126 158Z', cor, [-6, -8], .8);
  V(g, 'M-118 -28C-80 -36 -60 -36 -40 -30V6C-60 0 -80 0 -118 8Z', cor, [-4, -8], .8); V(g, 'M118 -28C80 -36 60 -36 40 -30V6C60 0 80 0 118 8Z', cor, [-4, -8], .8);
  V(g, selo(0, -14, 84, 18), cor, [-12, -11], .9); V(g, coracao(0, -14, 34), miolo, [-6, -6], .7);
  V(g, 'M-160 210V-46C-160 -146 -92 -204 0 -204S160 -146 160 -46V210H118V-44C118 -122 66 -164 0 -164S-118 -122 -118 -44V210Z', cor, [-11, -10], .9);
  pincel(g, [[-140, -60], [-126, -124], [-82, -170], [-20, -186]], 9, LUZ[cor], { pico: .4, at: { opacity: .8 } });
  return g;
}
