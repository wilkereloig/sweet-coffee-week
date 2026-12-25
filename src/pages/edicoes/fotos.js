/* Fotos do acervo que a página de Edições escolhe a dedo. A capa de cada edição é desenhada (secoes/Cenario.jsx).
   `reg` = registro numerado da edição; `combo` = o combo de uma casa. */
import { editionCombos, editionPhotos } from '../../data/imageLibrary'

const reg = (code, n, position) => ({ ...editionPhotos(code)[n - 1], ...(position && { position }) })
const combo = (code, parte, position) => ({ ...editionCombos(code).find((f) => f.src.includes(parte)), ...(position && { position }) })

/* A foto de cada edição no álbum da abertura e nas vizinhas do celular, da mais nova à estreia. */
export const ALBUM = {
  '2026.2': combo('2026.2', 'casa-1190', '50% 66%'),
  '2026.1': combo('2026.1', 'paneer-patisserie', '50% 60%'),
  '2025': reg('2025', 7, '50% 70%'),
  '2024': reg('2024', 3, '50% 60%'),
  '2023': reg('2023', 6, '50% 60%'),
  '2022': reg('2022', 7, '50% 66%'),
  '2021.2': combo('2021.2', 'bell-s-cafe', '50% 60%'),
  '2021.1': combo('2021.1', 'lulu-cafe', '50% 60%'),
  '2020.2': reg('2020.2', 6, '50% 60%'),
  '2020.1': reg('2020.1', 1, '50% 60%'),
  '2019.2': reg('2019.2', 12, '50% 60%'),
  '2019.1': combo('2019.1', 'sodie-doces', '50% 60%'),
  '2018.2': reg('2018.2', 2, '50% 60%'),
  '2018.1': reg('2018.1', 5, '50% 60%'),
  '2017.2': reg('2017.2', 8, '50% 60%'),
  '2017.1': reg('2017.1', 4, '50% 60%'),
  '2016': reg('2016', 5, '50% 60%'),
}
