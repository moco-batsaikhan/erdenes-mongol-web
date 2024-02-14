'use client'
import React, {useEffect, useMemo, useState} from 'react';
import {  GoogleMap as GoogleMapsAPI, Marker } from '@react-google-maps/api';


export default function GoogleMap(){

    const containerStyle = {
        width: '100%',
        height: '400px',
    };

    const center = {
        lat: 47.91445708918534,
        lng: 106.91572311097356
    };

    const markerPosition = {
        lat: 47.91445708918534,
        lng: 106.91572311097356
    };

    const [scriptLoaded, setScriptLoaded] = useState<boolean>(false);

    useEffect(() => {
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyA6SLlsuNrWom5vSvUY32gH7L662Ytp4bg&libraries=places`; 
        script.async = true;
        script.onload = () => {
            setScriptLoaded(true);
        };
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    if (!scriptLoaded) return <div>Loading...</div>;

    return  (
        <GoogleMapsAPI
            mapContainerStyle={containerStyle}
            center={center}
            zoom={10}
        >
            <Marker position={markerPosition} />
        </GoogleMapsAPI>
    ) 
}