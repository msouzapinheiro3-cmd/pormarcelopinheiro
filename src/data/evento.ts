// Evento "A Próxima Jogada" — fotos e vídeo ficam na pasta pública do Google Drive.
// Para trocar uma foto, copie o código do arquivo no Drive (o trecho depois de /d/ no link).
export const PASTA_DRIVE = 'https://drive.google.com/drive/folders/137RqmbPb_x9z8lsrKRLnIc_-Xo48xTN_';
export const VIDEO_DRIVE_ID = '12cz4VWs_vSXE_Wwt8RYCeTlhAqWY8LBF';

export const FOTO_CAPA = '1--cZkG-ZO_vO-GfFuWOjXuOfZ7N7eOaY'; // foto do grupo

export const FOTOS = [
  '1b6ufuaxMOkLDLjCUEhhL4ckeS700024m',
  '12o9kRip8Jps1AATEKXXKcL16JZVCsFbB',
  '13Ove3I2i94sPmd0YehhC3strGBg2RTQU',
  '1b9F47op1l4Zks827Zv5QlsxNRUfK0kVo',
  '16yVsle2QZgm1K1B5sqyefpBa_BlT0NFf',
  '1W9QsT4kDbx_w-LrA9yjHdFLqNUdDEZBt',
  '1aiQRNdoJdeq0HlnVQPu1pseTg1K-ySiK',
  '12wshVYUsF_n4q9s5Tk6zXeVDNrq-jqN8',
  '10ICk6KxHHwpvAglrPZk0fjA6xx7-BFwe',
  '1gxYbpWG3uP9G_9GzPac_Pcwd20IF1GY3',
  '1-aPl1PLmV2fNpNoXdSDKZUhKOaS91loM',
  '1Vn-ddGzMd-oFPUXTlnT_R6EvQQlxXw9n',
  '1ipggog7MipqDThHeBLyB6lSmDq4S5zDv',
  '1fEwU7h49eMpBKzempL-WQPOBirc_dnTs',
  '1bhdzilazfF3NQ7q0xwfuAGoDLLrEB4dg',
  '1A2ceGceMg7jm10rDCTtAykqlGgSyF4gL',
  '1Gyfu7D0Yi01T8tqGEz0tcHC6OG2DcCk0',
];

export const fotoUrl = (id: string, largura = 1600) => `https://lh3.googleusercontent.com/d/${id}=w${largura}`;
