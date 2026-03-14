import 'leaflet/dist/leaflet.css'
import { LayersControl, MapContainer, TileLayer, GeoJSON, FeatureGroup, Popup } from 'react-leaflet'
import MarkerClusterGroup from "react-leaflet-markercluster"


import "leaflet.markercluster/dist/MarkerCluster.css"
import "leaflet.markercluster/dist/MarkerCluster.Default.css"
import "leaflet-draw/dist/leaflet.draw.css"
import { EditControl } from 'react-leaflet-draw'
import './Map.css'

import { DataContext } from './../App'
import { useContext } from 'react'

const {BaseLayer, Overlay} = LayersControl


const Pops = ({type})=>{
    return(
        <div>
            <h2>Type: {type} </h2>
            <p>This is a metro station of bangladesh.</p>
        </div>
    )
}
const MapComponent = ()=>{
    const data = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": { "name": "Area A" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[90.3,23.7],[90.4,23.7],[90.4,23.8],[90.3,23.8],[90.3,23.7]]]
      }
    }
  ]
}

    const road = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": { "name": "Road" },
      "geometry": {
        "coordinates": [
          [
            90.37425106028269,
            23.758207590506416
          ],
          [
            90.38343408997275,
            23.758703467190273
          ],
          [
            90.38955488904247,
            23.758951588293755
          ],
          [
            90.38883579553965,
            23.764471258569387
          ],
          [
            90.39000641879443,
            23.7716360816884
          ],
          [
            90.3900961332759,
            23.775176807593212
          ],
          [
            90.39396499803524,
            23.776165342996208
          ],
          [
            90.39792468638234,
            23.77838953783946
          ],
          [
            90.39909508408704,
            23.786132715836416
          ],
          [
            90.40287710920484,
            23.807054764019583
          ],
          [
            90.40413846347292,
            23.81166936991721
          ],
          [
            90.40512992784107,
            23.816202638805507
          ],
          [
            90.40783269843524,
            23.81702785185668
          ],
          [
            90.41215762452867,
            23.817029336256894
          ],
          [
            90.41711584624045,
            23.82032938140233
          ]
        ],
        "type": "LineString"
      }
    }
  ]
}

    const metro = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.40737423525161,
          23.729913316325494
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.39665841794965,
          23.731905334124818
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.39608280110883,
          23.73949802723922
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.38705639832233,
          23.759061217594123
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.38309390560659,
          23.766487174175765
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.3800200282663,
          23.77851826910296
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.37193827605091,
          23.79919953455415
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.375522626801,
          23.790983899139235
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.36814381693875,
          23.808471800452466
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.36420482027086,
          23.826153996350754
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.36317657074221,
          23.84599372050475
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.3651608276893,
          23.85978586613571
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.36750374127683,
          23.86919897542886
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          90.35648571680406,
          23.87788393259264
        ],
        "type": "Point"
      }
    }
  ]
}



    const style = {
        color: 'red',
        weight: 2
    }
    const handleFeature = (feature, layer) =>{
        layer.on('click', ()=>{
            alert(feature.properties.name)
        })
    }
    const { text, setText } = useContext(DataContext)
    const onCreated = (e)=>{
        
            const layer = e.layer 
            const geojson = layer.toGeoJSON()
            setText(geojson)
            console.log(geojson)

    }

    return (
        <MapContainer center={[23.8, 90.4]} zoom={12} style={{height: '90vh'}}>
            <LayersControl collapsed={false}>
                <div>You can change layers and Basemap from here    </div>
                <BaseLayer name='OSM' checked>
                    <TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' />
                </BaseLayer>
                <BaseLayer name='Satelite'>
                    <TileLayer url='https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png' />
                </BaseLayer>
                <Overlay name='GeoJSON'>
                    <GeoJSON data={data} style={style} onEachFeature={handleFeature} />
                </Overlay>
                <Overlay name='Road' checked>
                    <GeoJSON data={road} style={style} onEachFeature={handleFeature} />
                </Overlay>
                <Overlay name='Metro Station'>
                    <GeoJSON data={metro} style={style}>
                        <Popup> <Pops type={metro.type} /> </Popup>
                    </GeoJSON>
                </Overlay>
                <Overlay name='Metro Cluster'>
                    <MarkerClusterGroup>
                        <GeoJSON data={metro} />
                    </MarkerClusterGroup>
                </Overlay>
                <FeatureGroup>
                    <EditControl 
                        position='topright'
                        onCreated={onCreated}
                        draw={{
                            polygon: true,
                            rectangle: true,
                            polyline: true,
                            circle: true,
                            marker: true
                        }}
                    />
                </FeatureGroup>
            </LayersControl>
        </MapContainer>
    )
}

export default MapComponent