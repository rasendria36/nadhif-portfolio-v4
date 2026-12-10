// Data halaman Network (network.html): diambil dari sisi telecom di cv-data.js agar tetap satu sumber.
// Gambar proyek memakai versi desain Network (blok navy) di assets/images/network/.
import { CV_DATA as BASE } from './cv-data.js';

const telecom = BASE.sides.telecom;

export const CV_DATA = {
  contact: BASE.contact,
  projects: telecom.projects.map((project) => ({
    ...project,
    image: project.image.replace('./assets/images/', './assets/images/network/'),
  })),
  certificates: telecom.certificates,
};
