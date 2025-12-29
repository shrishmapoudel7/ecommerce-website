import React from "react";


const brands = [
  "1STPLAYER", "ADATA", "AMD", "Acer", "Alienware", "Anker", "Antec", "Aoc", "Apple", "Asrock", "Asus", "addlink",
  "Beats", "Beelink", "Belkin", "Burnlush",
  "Canon", "Cisco", "Colorful", "Cooler Master", "Corsair", "Cryorig",
  "Deepcool","Dell","Digicom","Dynabook","EVGA","Elgato","Epson",
  "G.SKILL","Galax",  "Gamdias","Gelid Solutions","Generic","Gigabyte","Google","HP","Huawei","HyperX",
];


const groupBrands = (brands) => {
  const grouped = {};
  brands.forEach((brand) => {
    const first = /^[A-Z]$/.test(brand[0].toUpperCase()) ? brand[0].toUpperCase() : "#";
    if (!grouped[first]) grouped[first] = [];
    grouped[first].push(brand);
  });
  return grouped;
};

export default function BrandsPage() {
  const groupedBrands = groupBrands(brands);

  return (
    <div className="container my-5">
      <h2 className="mb-5 mt-5">Explore All Brands</h2>
      <div className="row g-5">
        {Object.keys(groupedBrands).sort().map((letter) => (
          <div key={letter} className="col-md-3 mb-4">
            <h5>{letter}</h5>
            <hr />
            {groupedBrands[letter].map((brand) => (
              <p key={brand} className="mb-1"> <strong>{brand} </strong></p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
