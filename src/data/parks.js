export const REGIONS = [
  'Northeast',
  'Southeast',
  'Midwest',
  'South',
  'Rocky Mountain',
  'Pacific',
  'Alaska',
  'Hawaii & Territories',
];

export const PARKS = [
  // ── Northeast ──────────────────────────────────────────────────
  { id: 'ACAD', name: 'Acadia', state: 'ME', region: 'Northeast', established: 1919, color: '#2d6a4f', coords: [-68.27, 44.34], funFact: 'First national park east of the Mississippi River.' },
  { id: 'CONG', name: 'Congaree', state: 'SC', region: 'Northeast', established: 2003, color: '#40916c', coords: [-80.78, 33.79], funFact: 'Largest intact expanse of old-growth bottomland hardwood forest in SE United States.' },
  { id: 'CUVA', name: 'Cuyahoga Valley', state: 'OH', region: 'Northeast', established: 2000, color: '#52b788', coords: [-81.57, 41.24], funFact: 'One of the most visited national parks — and only one in Ohio.' },
  { id: 'INDU', name: 'Indiana Dunes', state: 'IN', region: 'Northeast', established: 2019, color: '#74c69d', coords: [-87.05, 41.65], funFact: 'Habitat for over 350 bird species — more than any other national park.' },
  { id: 'ISRO', name: 'Isle Royale', state: 'MI', region: 'Northeast', established: 1940, color: '#1b4332', coords: [-88.55, 48.0], funFact: 'One of the least visited parks — a roadless island only reachable by boat or seaplane.' },
  { id: 'MACA', name: 'Mammoth Cave', state: 'KY', region: 'Northeast', established: 1941, color: '#b7e4c7', coords: [-86.1, 37.19], funFact: 'World\'s longest known cave system — over 400 miles explored.' },
  { id: 'NERI', name: 'New River Gorge', state: 'WV', region: 'Northeast', established: 2020, color: '#d8f3dc', coords: [-80.99, 37.87], funFact: 'Newest national park as of 2020; one of the oldest rivers in the world.' },
  { id: 'SHEN', name: 'Shenandoah', state: 'VA', region: 'Northeast', established: 1935, color: '#95d5b2', coords: [-78.35, 38.53], funFact: 'Skyline Drive runs the entire 105-mile length of the park.' },
  { id: 'VOYA', name: 'Voyageurs', state: 'MN', region: 'Northeast', established: 1975, color: '#081c15', coords: [-92.88, 48.49], funFact: 'A water-based park — roughly a third of it is water.' },

  // ── Southeast ──────────────────────────────────────────────────
  { id: 'BISC', name: 'Biscayne', state: 'FL', region: 'Southeast', established: 1980, color: '#0077b6', coords: [-80.42, 25.46], funFact: '95% of the park is underwater — ideal for snorkeling and diving.' },
  { id: 'DRTO', name: 'Dry Tortugas', state: 'FL', region: 'Southeast', established: 1992, color: '#00b4d8', coords: [-82.87, 24.63], funFact: 'Only accessible by boat or seaplane; home to the 19th-century Fort Jefferson.' },
  { id: 'EVER', name: 'Everglades', state: 'FL', region: 'Southeast', established: 1947, color: '#48cae4', coords: [-80.93, 25.32], funFact: 'Only place in the world where alligators and crocodiles coexist.' },
  { id: 'GRSM', name: 'Great Smoky Mountains', state: 'TN/NC', region: 'Southeast', established: 1934, color: '#90e0ef', coords: [-83.5, 35.68], funFact: 'Most visited national park in the US — over 12 million visitors a year.' },

  // ── Midwest ────────────────────────────────────────────────────
  { id: 'BADL', name: 'Badlands', state: 'SD', region: 'Midwest', established: 1978, color: '#c9a84c', coords: [-102.34, 43.75], funFact: 'Erodes about 1 inch per year — shaping one of Earth\'s fastest-changing landscapes.' },
  { id: 'THRO', name: 'Theodore Roosevelt', state: 'ND', region: 'Midwest', established: 1978, color: '#a07c5c', coords: [-103.43, 47.0], funFact: 'Named for the president who championed conservation and once ranched here.' },
  { id: 'WICA', name: 'Wind Cave', state: 'SD', region: 'Midwest', established: 1903, color: '#7b5e3b', coords: [-103.48, 43.57], funFact: 'One of the world\'s longest caves and the first cave designated a national park.' },
  { id: 'GWCA', name: 'Gateway Arch', state: 'MO', region: 'Midwest', established: 2018, color: '#d4a017', coords: [-90.18, 38.62], funFact: 'The tallest arch in the world at 630 feet, commemorating westward expansion.' },
  { id: 'HOSP', name: 'Hot Springs', state: 'AR', region: 'Midwest', established: 1921, color: '#e9c46a', coords: [-93.05, 34.51], funFact: 'Oldest federally protected area in the US, established in 1832.' },

  // ── South ──────────────────────────────────────────────────────
  { id: 'BIBE', name: 'Big Bend', state: 'TX', region: 'South', established: 1944, color: '#e76f51', coords: [-103.24, 29.25], funFact: 'More bird species (450+) than any other national park.' },
  { id: 'CAVE', name: 'Carlsbad Caverns', state: 'NM', region: 'South', established: 1930, color: '#f4a261', coords: [-104.56, 32.17], funFact: 'Home to the largest known natural limestone chamber in North America.' },
  { id: 'GUMO', name: 'Guadalupe Mountains', state: 'TX', region: 'South', established: 1966, color: '#e9c46a', coords: [-104.87, 31.92], funFact: 'Contains the highest peak in Texas: Guadalupe Peak at 8,751 ft.' },
  { id: 'WHSA', name: 'White Sands', state: 'NM', region: 'South', established: 2019, color: '#f9f7f0', coords: [-106.17, 32.78], funFact: 'World\'s largest gypsum dunefield — 275 square miles of white sand.' },

  // ── Rocky Mountain ─────────────────────────────────────────────
  { id: 'ARCH', name: 'Arches', state: 'UT', region: 'Rocky Mountain', established: 1971, color: '#e07a5f', coords: [-109.59, 38.68], funFact: 'Contains over 2,000 natural stone arches — more than anywhere else on Earth.' },
  { id: 'BLCA', name: 'Black Canyon of the Gunnison', state: 'CO', region: 'Rocky Mountain', established: 1999, color: '#3d405b', coords: [-107.72, 38.57], funFact: 'Some walls receive less than 30 minutes of sunlight per day.' },
  { id: 'BRCA', name: 'Bryce Canyon', state: 'UT', region: 'Rocky Mountain', established: 1928, color: '#f2cc8f', coords: [-112.18, 37.57], funFact: 'Largest concentration of hoodoos (tall, thin rock spires) on Earth.' },
  { id: 'CANY', name: 'Canyonlands', state: 'UT', region: 'Rocky Mountain', established: 1964, color: '#e07a5f', coords: [-109.82, 38.2], funFact: 'Utah\'s largest national park — carved by the Colorado and Green Rivers.' },
  { id: 'CARE', name: 'Capitol Reef', state: 'UT', region: 'Rocky Mountain', established: 1971, color: '#c77b47', coords: [-111.16, 38.09], funFact: 'Named for the white Navajo Sandstone dome resembling the US Capitol building.' },
  { id: 'GLAC', name: 'Glacier', state: 'MT', region: 'Rocky Mountain', established: 1910, color: '#457b9d', coords: [-113.79, 48.7], funFact: 'Had 150 glaciers in 1850; fewer than 30 active glaciers remain today.' },
  { id: 'GRSA', name: 'Great Sand Dunes', state: 'CO', region: 'Rocky Mountain', established: 2004, color: '#dda15e', coords: [-105.59, 37.73], funFact: 'Tallest sand dunes in North America, rising up to 750 feet.' },
  { id: 'MEVE', name: 'Mesa Verde', state: 'CO', region: 'Rocky Mountain', established: 1906, color: '#9c6b30', coords: [-108.49, 37.18], funFact: 'Home to the most notable and best-preserved ancient cliff dwellings in the US.' },
  { id: 'GRBA', name: 'Great Basin', state: 'NV', region: 'Rocky Mountain', established: 1986, color: '#264653', coords: [-114.26, 39.0], funFact: 'Contains the oldest living trees on Earth — bristlecone pines over 5,000 years old.' },
  { id: 'ROMO', name: 'Rocky Mountain', state: 'CO', region: 'Rocky Mountain', established: 1915, color: '#219ebc', coords: [-105.68, 40.4], funFact: 'Trail Ridge Road reaches 12,183 ft — highest continuous paved road in the US.' },
  { id: 'ZION', name: 'Zion', state: 'UT', region: 'Rocky Mountain', established: 1919, color: '#bc4749', coords: [-113.05, 37.3], funFact: 'The Narrows — a slot canyon hike through the Virgin River — is one of the world\'s best.' },
  { id: 'YELL', name: 'Yellowstone', state: 'WY/MT/ID', region: 'Rocky Mountain', established: 1872, color: '#f4d35e', coords: [-110.5, 44.6], funFact: 'World\'s first national park; contains more than half the world\'s geysers.' },
  { id: 'GRTE', name: 'Grand Teton', state: 'WY', region: 'Rocky Mountain', established: 1929, color: '#a8dadc', coords: [-110.8, 43.79], funFact: 'The Teton Range rose to its current height in only 9–13 million years.' },
  { id: 'PEFO', name: 'Petrified Forest', state: 'AZ', region: 'Rocky Mountain', established: 1962, color: '#bc6c25', coords: [-109.78, 35.07], funFact: 'One of the world\'s largest concentrations of petrified wood — 225 million years old.' },
  { id: 'SAGU', name: 'Saguaro', state: 'AZ', region: 'Rocky Mountain', established: 1994, color: '#8aad6f', coords: [-111.17, 32.25], funFact: 'Home to the iconic saguaro cactus, which can live over 150 years.' },
  { id: 'GRCA', name: 'Grand Canyon', state: 'AZ', region: 'Rocky Mountain', established: 1919, color: '#e9c46a', coords: [-112.14, 36.06], funFact: 'Exposes nearly 2 billion years of Earth\'s geological history.' },

  // ── Pacific ────────────────────────────────────────────────────
  { id: 'CHIS', name: 'Channel Islands', state: 'CA', region: 'Pacific', established: 1980, color: '#023e8a', coords: [-119.7, 34.01], funFact: 'Called the "Galapagos of North America" for its unique plant and animal life.' },
  { id: 'DEVA', name: 'Death Valley', state: 'CA/NV', region: 'Pacific', established: 1994, color: '#f3722c', coords: [-116.93, 36.5], funFact: 'Hottest place on Earth; recorded 130°F in 2021. Also lowest point in North America.' },
  { id: 'JOTR', name: 'Joshua Tree', state: 'CA', region: 'Pacific', established: 1994, color: '#f8961e', coords: [-116.17, 33.89], funFact: 'Where the Mojave and Sonoran deserts meet. Joshua Trees are actually a type of yucca.' },
  { id: 'LAVO', name: 'Lassen Volcanic', state: 'CA', region: 'Pacific', established: 1916, color: '#d62839', coords: [-121.51, 40.49], funFact: 'One of only two places in the world with all four types of volcanoes.' },
  { id: 'MORA', name: 'Mount Rainier', state: 'WA', region: 'Pacific', established: 1899, color: '#4cc9f0', coords: [-121.73, 46.85], funFact: 'Has the most glaciers (26) of any peak in the contiguous US.' },
  { id: 'NOCA', name: 'North Cascades', state: 'WA', region: 'Pacific', established: 1968, color: '#2c7da0', coords: [-121.2, 48.7], funFact: 'Some of the most rugged terrain in the US — called the "American Alps."' },
  { id: 'OLYM', name: 'Olympic', state: 'WA', region: 'Pacific', established: 1938, color: '#168aad', coords: [-123.5, 47.97], funFact: 'Three distinct ecosystems: glacier-capped peaks, old-growth temperate rainforest, and coastline.' },
  { id: 'PINN', name: 'Pinnacles', state: 'CA', region: 'Pacific', established: 2013, color: '#7b2d8b', coords: [-121.18, 36.49], funFact: 'One of few nesting areas for the endangered California condor.' },
  { id: 'REDW', name: 'Redwood', state: 'CA', region: 'Pacific', established: 1968, color: '#2d6a4f', coords: [-124.0, 41.3], funFact: 'Home to the world\'s tallest trees — coast redwoods reaching over 350 feet.' },
  { id: 'SEQU', name: 'Sequoia', state: 'CA', region: 'Pacific', established: 1890, color: '#40916c', coords: [-118.58, 36.43], funFact: 'Home to the largest tree by volume on Earth: General Sherman Tree.' },
  { id: 'KICA', name: 'Kings Canyon', state: 'CA', region: 'Pacific', established: 1940, color: '#52b788', coords: [-118.55, 36.8], funFact: 'Kings Canyon is one of the deepest in North America — deeper than the Grand Canyon.' },
  { id: 'CRLA', name: 'Crater Lake', state: 'OR', region: 'Pacific', established: 1902, color: '#0077b6', coords: [-122.1, 42.94], funFact: 'Deepest lake in the US at 1,943 feet; formed in the caldera of a collapsed volcano.' },
  { id: 'YOSE', name: 'Yosemite', state: 'CA', region: 'Pacific', established: 1890, color: '#74c69d', coords: [-119.53, 37.87], funFact: 'El Capitan is the world\'s largest exposed granite monolith — 3,000 ft tall.' },

  // ── Alaska ─────────────────────────────────────────────────────
  { id: 'DENA', name: 'Denali', state: 'AK', region: 'Alaska', established: 1917, color: '#4e9af1', coords: [-151.0, 63.33], funFact: 'Home to Denali — the highest peak in North America at 20,310 ft.' },
  { id: 'GAAR', name: 'Gates of the Arctic', state: 'AK', region: 'Alaska', established: 1980, color: '#6c757d', coords: [-153.3, 67.78], funFact: 'No roads, no trails — one of the most remote parks in the world.' },
  { id: 'GLBA', name: 'Glacier Bay', state: 'AK', region: 'Alaska', established: 1980, color: '#adb5bd', coords: [-136.9, 58.5], funFact: '200 years ago the bay was a single massive glacier — now retreated 65 miles.' },
  { id: 'KATM', name: 'Katmai', state: 'AK', region: 'Alaska', established: 1980, color: '#5e8b7e', coords: [-155.01, 58.5], funFact: 'Famous for brown bears catching sockeye salmon at Brooks Falls.' },
  { id: 'KEFJ', name: 'Kenai Fjords', state: 'AK', region: 'Alaska', established: 1980, color: '#3a7ca5', coords: [-150.06, 59.92], funFact: 'Home to the Harding Icefield — one of the largest icefields in the US.' },
  { id: 'KOVA', name: 'Kobuk Valley', state: 'AK', region: 'Alaska', established: 1980, color: '#81a1c1', coords: [-159.2, 67.55], funFact: 'Above the Arctic Circle; contains the Great Kobuk Sand Dunes.' },
  { id: 'LACL', name: 'Lake Clark', state: 'AK', region: 'Alaska', established: 1980, color: '#5e81ac', coords: [-153.5, 60.97], funFact: 'No roads connect to it — only accessible by small plane.' },
  { id: 'WRST', name: 'Wrangell-St. Elias', state: 'AK', region: 'Alaska', established: 1980, color: '#88c0d0', coords: [-142.99, 61.0], funFact: 'Largest national park in the US — larger than the entire country of Switzerland.' },

  // ── Hawaii & Territories ────────────────────────────────────────
  { id: 'HALE', name: 'Haleakalā', state: 'HI', region: 'Hawaii & Territories', established: 1916, color: '#f4a261', coords: [-156.16, 20.72], funFact: 'The dormant Haleakalā volcano\'s summit rises 10,023 ft above sea level.' },
  { id: 'HAVO', name: 'Hawaiʻi Volcanoes', state: 'HI', region: 'Hawaii & Territories', established: 1916, color: '#e76f51', coords: [-155.47, 19.38], funFact: 'One of the most active volcanoes on Earth — Kīlauea has erupted continuously since 1983.' },
  { id: 'NPSA', name: 'American Samoa', state: 'AS', region: 'Hawaii & Territories', established: 1988, color: '#2ec4b6', coords: [-170.68, -14.26], funFact: 'Only US national park south of the equator; one of the world\'s oldest tropical rainforests.' },
  { id: 'VIIS', name: 'Virgin Islands', state: 'USVI', region: 'Hawaii & Territories', established: 1956, color: '#06d6a0', coords: [-64.73, 18.34], funFact: 'About 60% of the island of St. John is protected parkland.' },
];
