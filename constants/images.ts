export const IMAGE_URLS: Record<number, string> = {
  1: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/otsnml7cwe51xsd5o6l3m',
  2: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/bqiogy8al8yo2g4pcrrg8',
  3: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/dm1nf7lait8x47zheom7t',
  4: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/4p0i98oszbn4seedcccms',
  5: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/1mrkz2i81j875hentfkmg',
  6: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/3hfb6kfooxsk160oq4t73',
  7: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/w68iqrh6ty52sjper2d8g',
  8: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/p06du1mlhv19jkj1pis12',
  9: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/wgeneouihlxil49thqw18',
  10: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/2ozvdd44yulbwp7n2t7gl',
  11: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/7zc7f5lyk0qr594saiylz',
  12: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/6ku4bsngbrbbcw9uv9zuy',
  13: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/0zo1v7mdz1uahnobgxyf7',
  14: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/qi9xi8fikqkjcyw8tvc40',
  15: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/136owuzraooz9qbp7m2g1',
  16: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/sfyz9d9wwrxmh1k3v3llc',
  17: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/we9f157v3ggkd2pnefq9d',
  18: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/0s08bdea8sldzko803a9e',
  19: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/1gaap55gdr3f9ekk6l3yj',
  20: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/k69zw1ouapcige8dlx5nz',
  21: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/5u0p6i3e38jyk46ti78vl',
  22: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/mimq2etcbevj3tung68wz',
  23: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/nsgdjfk7qnfjetsys33vw',
  24: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/jvj0eym3uvzfxc683xwsc',
  25: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/ras1k3n4edk49s9251bnp',
  26: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/sdbj4615y1p2odzx8f42q',
  27: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/5qepimrl3e83ln3fxuewc',
};

export function getImageUrl(index: number): string | undefined {
  return IMAGE_URLS[index];
}

export const LOCAL_IMAGES: Record<number, any> = {
  1: require('../assets/images/image1.png'),
  2: require('../assets/images/image2.png'),
  3: require('../assets/images/image3.png'),
  4: require('../assets/images/image4.png'),
  5: require('../assets/images/image5.png'),
  6: require('../assets/images/image6.png'),
  7: require('../assets/images/image7.png'),
  8: require('../assets/images/image8.png'),
  9: require('../assets/images/image9.png'),
  10: require('../assets/images/image10.png'),
  11: require('../assets/images/image11.png'),
  12: require('../assets/images/image12.png'),
  13: require('../assets/images/image13.png'),
  14: require('../assets/images/image14.png'),
  15: require('../assets/images/image15.png'),
  16: require('../assets/images/image16.png'),
  17: require('../assets/images/image17.png'),
  18: require('../assets/images/image18.png'),
  19: require('../assets/images/image19.png'),
  20: require('../assets/images/image20.png'),
  21: require('../assets/images/image21.png'),
  22: require('../assets/images/image22.png'),
  23: require('../assets/images/image23.png'),
  24: require('../assets/images/image24.png'),
  25: require('../assets/images/image25.png'),
  26: require('../assets/images/image26.png'),
  27: require('../assets/images/image27.png'),
};

export function getLocalImage(index: number): any | undefined {
  const image = LOCAL_IMAGES[index];
  if (image && typeof image === 'object' && 'uri' in image) {
    if (!image.uri || typeof image.uri !== 'string' || image.uri.trim() === '') {
      console.warn(`[Images] Empty URI for image ${index}, skipping`);
      return undefined;
    }
  }
  return image;
}

export const CARE_BACKGROUNDS: Record<number, any> = {
  1: require('../assets/carePageBackgrounds/1.jpg'),
  2: require('../assets/carePageBackgrounds/2.jpg'),
  3: require('../assets/carePageBackgrounds/3.jpg'),
  4: require('../assets/carePageBackgrounds/4.jpg'),
  5: require('../assets/carePageBackgrounds/5.jpg'),
  6: require('../assets/carePageBackgrounds/6.jpg'),
  7: require('../assets/carePageBackgrounds/7.jpg'),
  8: require('../assets/carePageBackgrounds/8.jpg'),
  9: require('../assets/carePageBackgrounds/9.jpg'),
  10: require('../assets/carePageBackgrounds/10.jpg'),
};

export function getCareBackground(index: number): any | undefined {
  return CARE_BACKGROUNDS[index];
}
