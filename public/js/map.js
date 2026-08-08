maptilersdk.config.apiKey = mapToken;
const map = new maptilersdk.Map({
    container: 'map', // container's id or the HTML element to render the map
    style: maptilersdk.MapStyle.STREETS, // style URL
    center: listing.geometry.coordinates, // starting position [lng, lat]
    zoom: 10.68, // starting zoom
});

const marker = new maptilersdk.Marker({ color: "#ff0000ff" })
    .setLngLat(listing.geometry.coordinates)
    .setPopup(new maptilersdk.Popup({ offset: 25})
        .setHTML(`<h4>${listing.title}</h4><h5>${listing.location}</h5><p>Exact location will be provided after booking</p>`)
        .setMaxWidth("300px"))
    .addTo(map);

