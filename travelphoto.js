const na_travel = ['Boston, Massachusetts, USA', 'Jersey City, New Jersey, USA', 'Las Vegas, Nevada, USA', 'Long Beach, California, USA', 
    'Los Angeles, California, USA', 'New York, New York, USA', 'Portland, Maine, USA', 'Providence, Rhode Island, USA', 'San Diego, California, USA', 
    'Seabrook, New Hampshire, USA', 'Seattle, Washington, USA', 'Stamford, Connecticut, USA'
];

const eu_travel = ['Amsterdam, Netherlands', 'Brussels, Belgium', 'Fira, Greece', 'Giethoorn, Netherlands', 'Oía, Greece'
];

const asia_travel = ['Da Nang, Vietnam', 'Hanoi, Vietnam', 'Ho Chi Minh City, Vietnam', 'Hoi An, Vietnam', 'Jiufen, Taiwan', 'Kyoto, Japan',
    'Ninh Binh, Vietnam', 'Osaka, Japan', 'Oía, Greece','Seoul, South Korea', 'Taipei, Taiwan', 'Vung Tau, Vietnam'
];

const na_grid = document.getElementById("na-grid");

for (let i = 0; i < na_travel.length; i++) {
    const card = document.createElement("div");
    card.className = "photo-card";
    
    card.innerHTML = `<figure>
        <img src ="assets/travelphotography/${na_travel[i]}.jpg" />
        <figcaption> ${na_travel[i]} </figcaption>
    </figure>`;

    na_grid.appendChild(card);
}

const eu_grid = document.getElementById("eu-grid");

for (let i = 0; i < eu_travel.length; i++) {
    const card = document.createElement("div");
    card.className = "photo-card";
    
    card.innerHTML = `<figure>
        <img src ="assets/travelphotography/${eu_travel[i]}.jpg" />
        <figcaption> ${eu_travel[i]} </figcaption>
    </figure>`;

    eu_grid.appendChild(card);
}

const asia_grid = document.getElementById("asia-grid");

for (let i = 0; i < asia_travel.length; i++) {
    const card = document.createElement("div");
    card.className = "photo-card";
    
    card.innerHTML = `<figure>
        <img src ="assets/travelphotography/${asia_travel[i]}.jpg" />
        <figcaption> ${asia_travel[i]} </figcaption>
    </figure>`;

    asia_grid.appendChild(card);
}