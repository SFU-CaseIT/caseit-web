/**
 * Marker data for the About page globe ("A proven global community").
 *
 * Each entry is one dot on the globe, placed at the school's main campus.
 * Coordinates are approximate (two to three decimals is plenty at globe scale).
 *
 * TODO(content): INSTITUTIONS_2027 is still a placeholder (the "All" list). Replace it
 * with this year's competing universities, e.g. by filtering INSTITUTIONS_ALL by name.
 */

export type GlobeInstitution = {
  /** University name. Not shown yet, kept for future labels. */
  name: string;
  lat: number;
  lng: number;
};

/** Host: Simon Fraser University, Vancouver. Always shown, with the red label. */
export const HOST = { name: "Simon Fraser University", lat: 49.28, lng: -123.12 };

/** "All" filter: every institution that has competed at CaseIT. */
export const INSTITUTIONS_ALL: GlobeInstitution[] = [
  // North America
  { name: "Concordia University", lat: 45.497, lng: -73.579 },
  { name: "Carnegie Mellon University", lat: 40.443, lng: -79.943 },
  { name: "Emory University", lat: 33.791, lng: -84.324 },
  { name: "HEC Montréal", lat: 45.503, lng: -73.621 },
  { name: "Iowa State University", lat: 42.027, lng: -93.648 },
  { name: "Indiana University", lat: 39.168, lng: -86.523 },
  { name: "Kwantlen Polytechnic University", lat: 49.133, lng: -122.871 },
  { name: "McMaster University", lat: 43.261, lng: -79.919 },
  { name: "North Carolina State University", lat: 35.785, lng: -78.682 },
  { name: "Queen’s University", lat: 44.225, lng: -76.495 },
  { name: "Tecnológico de Monterrey", lat: 25.651, lng: -100.29 },
  { name: "University of Alberta", lat: 53.523, lng: -113.526 },
  { name: "University of Calgary", lat: 51.078, lng: -114.133 },
  { name: "University of Houston", lat: 29.72, lng: -95.344 },
  { name: "University of Minnesota", lat: 44.974, lng: -93.228 },
  { name: "University of Ottawa", lat: 45.423, lng: -75.683 },
  { name: "Universidad Panamericana", lat: 19.37, lng: -99.183 },
  { name: "University of Texas at Dallas", lat: 32.986, lng: -96.75 },
  { name: "University of Toronto", lat: 43.663, lng: -79.396 },
  { name: "University of Washington", lat: 47.655, lng: -122.303 },
  { name: "University of Wisconsin", lat: 43.076, lng: -89.412 },
  { name: "Western University", lat: 43.009, lng: -81.273 },
  { name: "Wilfrid Laurier University", lat: 43.474, lng: -80.528 },

  // Europe
  { name: "Aarhus University", lat: 56.168, lng: 10.203 },
  { name: "Copenhagen Business School", lat: 55.681, lng: 12.53 },
  { name: "Corvinus University of Budapest", lat: 47.486, lng: 19.058 },
  { name: "Maastricht University", lat: 50.848, lng: 5.688 },
  { name: "Rotterdam Business School", lat: 51.917, lng: 4.484 },
  { name: "Technological University Dublin", lat: 53.354, lng: -6.279 },
  { name: "The University of Manchester", lat: 53.467, lng: -2.234 },
  { name: "Technical University of Munich", lat: 48.149, lng: 11.568 },
  { name: "Université Libre de Bruxelles", lat: 50.813, lng: 4.382 },
  { name: "University of St. Gallen", lat: 47.432, lng: 9.375 },

  // Asia & Australia
  { name: "Bandung Institute of Technology", lat: -6.891, lng: 107.61 },
  { name: "Chinese University of Hong Kong", lat: 22.42, lng: 114.207 },
  { name: "Chulalongkorn University", lat: 13.738, lng: 100.532 },
  { name: "Deakin University", lat: -37.847, lng: 145.115 },
  { name: "Hong Kong University", lat: 22.283, lng: 114.137 },
  { name: "Hong Kong University of Science and Technology", lat: 22.336, lng: 114.263 },
  { name: "Korea University Business School", lat: 37.59, lng: 127.032 },
  { name: "National University of Singapore", lat: 1.296, lng: 103.776 },
  { name: "National Chengchi University", lat: 24.987, lng: 121.576 },
  { name: "Royal Melbourne Institute of Technology", lat: -37.808, lng: 144.963 },
];

/** "2027" filter. TODO(content): placeholder, shows every institution until the 2027 list is in. */
export const INSTITUTIONS_2027: GlobeInstitution[] = INSTITUTIONS_ALL;
