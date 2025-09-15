import { DateFormatter } from 'src/helpers';

const logo = {
  image: 'src/assets/logoQ.png',
  width: 85,
  height: 60,
  alignment: 'center',
  margin: [0, 0, 0, 20],
};

const currentDate = {
  text: DateFormatter.getDDMMMMYYYY(new Date()),
  alignment: 'right',
  margin: [20, 30],
  fontSize: 10,
};

export interface HeaderOptions {
  title?: string | string[];
  subTitle?: string;
  showLogo?: boolean;
  showDate?: boolean;
  titleColor?: string;
  titleMargin?: number[];
}

export function headerSection(options: HeaderOptions): any {
  const { title, subTitle, showLogo = true, showDate = true } = options;

  const headerLogo = showLogo
    ? Object.assign({}, logo, {
        margin: [0, 10, 20, 0],
        alignment: 'left',
        width: 65,
        height: 45,
      })
    : undefined;
  const headerDate = showDate ? currentDate : undefined;

  // Subtítulo visual (azul, grande, negrita)
  const headerSubTitle = subTitle
    ? {
        text: subTitle,
        alignment: 'center',
        margin: [0, 0, 0, 0],
        fontSize: 17,
        color: '#003366',
        bold: true,
      }
    : undefined;

  // Título principal visual (gris, pequeño, mayúsculas)
  let headerTitle;
  if (title) {
    headerTitle = {
      stack: [
        {
          text: Array.isArray(title)
            ? title.map((t) => t.toUpperCase())
            : String(title).toUpperCase(),
          alignment: 'center',
          margin: [0, 0, 0, 2],
          color: '#888888',
          bold: false,
          fontSize: 11,
          letterSpacing: 1,
        },
        headerSubTitle,
      ].filter(Boolean),
    };
  } else {
    headerTitle = undefined;
  }

  return {
    margin: [0, 10, 0, 18],
    columns: [
      headerLogo,
      {
        width: '*',
        margin: [0, 0, 0, 0],
        stack: [headerTitle].filter(Boolean),
        alignment: 'center',
      },
      headerDate,
    ].filter(Boolean),
    columnGap: 10,
    heights: 'auto',
    alignment: 'middle',
  };
}
