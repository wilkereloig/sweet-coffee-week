// Roupas da Eline além das três da atriz (as mesmas do jogo). Uma roupa por cena, cada uma com o seu brinco (Wilker, 29/12).
Object.assign(ROUPA_ELINE, {
  // camisa de linho aberta: a Eline que anda pela cidade
  camisa(g, cor = 'amarelo', dentro = 'creme') {
    const dD = 'M400 880C450 1000 570 1010 640 876L720 940V1540H300V940Z'; corpo(g, dD, dentro, TOM[dentro], [12, -10], { k: .7 }); pincel(g, [[396, 892], [460, 982], [560, 988], [640, 890]], 13, TOM[dentro], { pico: .5 });
    const E = 'M350 892C312 916 256 928 212 948C166 970 136 1010 120 1068C102 1140 96 1230 88 1540H452C452 1360 446 1220 420 1120C396 1030 362 970 350 892Z', D = 'M686 888C724 910 772 922 814 944C860 966 890 1010 904 1068C922 1140 928 1230 936 1540H560C566 1360 580 1220 612 1120C640 1030 676 970 686 888Z';
    [E, D].forEach((d, i) => { projeta(g, dD, d, [i ? -10 : 10, 6], TOM[dentro], { borra: 14, k: .75 }); corpo(g, d, cor, TOM[cor], [14, -13], { k: .85 }); const c = recorte(g, d); dobras(c, cor, i ? [[[808, 1050], [784, 1160], [796, 1330]], [[884, 1110], [854, 1190], [862, 1300]]] : [[[222, 1050], [246, 1160], [232, 1330]], [[142, 1110], [170, 1190], [162, 1300]]]); pincel(c, i ? [[626, 1090], [588, 1220], [578, 1540]] : [[406, 1090], [434, 1220], [436, 1540]], 9, TOM[cor], { ini: .8, fim: .8 }); });
    const cE = 'M356 872C312 884 272 912 252 952C300 960 348 990 384 1040C392 1000 384 930 356 872Z', cD = 'M680 868C726 880 766 908 786 948C738 956 690 986 654 1036C646 996 654 926 680 868Z'; corpo(g, cE, cor, TOM[cor], [-8, -9], { k: .6, luz: .8 }); corpo(g, cD, cor, TOM[cor], [9, -9], { k: .7, luz: .7 });
    [1170, 1270, 1370].forEach(y => { forma(g, oval(414 + (y - 1170) * .04, y, 9), 'creme'); forma(g, oval(414 + (y - 1170) * .04, y, 3), TOM[cor]); });
  },
});
