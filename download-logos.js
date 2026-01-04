import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logos = [
  {
    name: 'kodnest',
    url: 'https://media.licdn.com/dms/image/C560BAQFAVLoL6j71Kg/company-logo_200_200/0/1657630844148?e=1715817600&v=beta&t=AYkOVYZBAsyHXB5ftqKZLXKqKu5YGgbSjgzHs7LDXaI'
  },
  {
    name: 'megaminds',
    url: 'https://megaminds.co.in/assets/img/logo.png'
  },
  {
    name: 'navmit',
    url: 'https://media.licdn.com/dms/image/C4E0BAQGiNtWtVBRkKg/company-logo_200_200/0/1630651452269?e=1715817600&v=beta&t=Wd9A5rT7rz7cGlV7F3CdE-RYRu7v5tH5K5LhGJqYGzQ'
  },
  {
    name: 'code-alpha',
    url: 'https://media.licdn.com/dms/image/D560BAQH_BGgmq0m3Kw/company-logo_200_200/0/1697699620324/code_alpha_logo?e=1715817600&v=beta&t=Hs0Kz1-B8TZqwvHwGkWgGBB-4cEQNYnluBaJzRNBGbE'
  },
  {
    name: 'smart-bridge',
    url: 'https://media.licdn.com/dms/image/C4E0BAQFi0BnR2c2j2g/company-logo_200_200/0/1630651615171?e=1715817600&v=beta&t=0MJXmN5Ip9oWBE0J7jYPgZvqG1B8VgXgDhCWTBwwG0I'
  },
  {
    name: 'smart-interns',
    url: 'https://media.licdn.com/dms/image/C4D0BAQHR4eChHGt0dg/company-logo_200_200/0/1630653279550?e=1715817600&v=beta&t=KQJ-SHa4DLCgH4L6h0Xt4vRR-q9F3-h5ZJvHbl9qJhY'
  }
];

const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 200) {
        res.pipe(fs.createWriteStream(filepath))
           .on('error', reject)
           .once('close', () => resolve(filepath));
      } else {
        res.resume();
        reject(new Error(`Request Failed With a Status Code: ${res.statusCode}`));
      }
    });
  });
};

const downloadDir = path.join(__dirname, 'public', 'images', 'companies');

if (!fs.existsSync(downloadDir)) {
  fs.mkdirSync(downloadDir, { recursive: true });
}

Promise.all(
  logos.map(logo => 
    downloadImage(
      logo.url, 
      path.join(downloadDir, `${logo.name}.png`)
    ).catch(error => console.error(`Error downloading ${logo.name}:`, error))
  )
).then(() => console.log('All downloads completed')); 