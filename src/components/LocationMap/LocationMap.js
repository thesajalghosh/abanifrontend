"use client";
import React, { useEffect, useRef, useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import { BiLoaderAlt } from "react-icons/bi";

export default function LocationMap({ onLocationSelect }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [leafletLoaded, setLeafletLoaded] = useState(false);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [currentAddress, setCurrentAddress] = useState("");
  const [coords, setCoords] = useState({ lat: 22.5726, lng: 88.3639 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const loadLeaflet = () => {
      if (window.L) {
        setLeafletLoaded(true);
        return;
      }

      if (!document.getElementById("leaflet-cdn-css")) {
        const link = document.createElement("link");
        link.id = "leaflet-cdn-css";
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(link);
      }

      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.async = true;
      script.onload = () => setLeafletLoaded(true);
      document.body.appendChild(script);
    };

    loadLeaflet();
  }, []);

  const handleReverseGeocode = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      const data = await res.json();
      if (data && data.address) {
        const addr = data.address;
        const road = addr.road || addr.pedestrian || addr.suburb || addr.neighbourhood || "";
        const suburb = addr.suburb || addr.city_district || "";
        const city = addr.city || addr.town || addr.village || "";
        const pincode = addr.postcode || "";
        const display_name = data.display_name || "";

        const address1 = road ? String(road) : "";
        const address2 = suburb || city ? `${suburb}${suburb && city ? ", " : ""}${city}` : "";
        const landmark = display_name ? display_name.split(",").slice(0, 2).join(",") : "";

        setCurrentAddress(display_name);

        onLocationSelect({
          address1,
          address2,
          landmark,
          pincode,
          lat,
          lng,
          formattedAddress: display_name,
        });
      }
    } catch (e) {
      console.error("Geocoding failed", e);
    }
  };

  useEffect(() => {
    if (!leafletLoaded || !mapContainerRef.current) return;

    const L = window.L;

    const customIcon = L.icon({
      iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
      shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });

    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current).setView([coords.lat, coords.lng], 13);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(mapRef.current);

      markerRef.current = L.marker([coords.lat, coords.lng], {
        draggable: true,
        icon: customIcon,
      }).addTo(mapRef.current);

      markerRef.current.on("dragend", async (event) => {
        const marker = event.target;
        const position = marker.getLatLng();
        setCoords({ lat: position.lat, lng: position.lng });
        await handleReverseGeocode(position.lat, position.lng);
      });

      mapRef.current.on("click", async (event) => {
        const position = event.latlng;
        markerRef.current.setLatLng(position);
        setCoords({ lat: position.lat, lng: position.lng });
        await handleReverseGeocode(position.lat, position.lng);
      });

      handleReverseGeocode(coords.lat, coords.lng);
    }
  }, [leafletLoaded]);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setLoadingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ lat: latitude, lng: longitude });

        if (mapRef.current && markerRef.current) {
          const L = window.L;
          const pos = new L.LatLng(latitude, longitude);
          mapRef.current.setView(pos, 16);
          markerRef.current.setLatLng(pos);
          await handleReverseGeocode(latitude, longitude);
        }
        setLoadingLocation(false);
      },
      (error) => {
        console.error("Geolocation error:", error);
        alert("Failed to access your location. Please drop the pin manually on the map.");
        setLoadingLocation(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Use Current Location Button */}
      <div className="flex justify-start">
        <button
          type="button"
          className="inline-flex items-center gap-2 bg-[#583ebb] hover:bg-[#4d36a5] text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-md shadow-purple-950/20 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0 sm:w-auto w-full justify-center cursor-pointer"
          onClick={handleUseCurrentLocation}
          disabled={loadingLocation}
        >
          {loadingLocation ? (
            <BiLoaderAlt className="animate-spin" size={18} />
          ) : (
            <FaLocationDot size={16} />
          )}
          <span>{loadingLocation ? "Detecting location..." : "Use My Current Location"}</span>
        </button>
      </div>

      {/* Map Container */}
      <div
        ref={mapContainerRef}
        className="w-full h-[220px] sm:h-[280px] bg-[#161618] rounded-xl overflow-hidden border border-neutral-800 shadow-inner"
        style={{ zIndex: 1 }}
      >
        {!leafletLoaded && (
          <div className="w-full h-full flex flex-col justify-center items-center gap-3 text-neutral-400 text-sm">
            <BiLoaderAlt className="animate-spin text-violet-500" size={32} />
            <span>Loading Map Canvas...</span>
          </div>
        )}
      </div>

      {/* Selected Address Display */}
      {currentAddress && (
        <div className="bg-violet-950/20 border border-violet-500/15 p-3 rounded-xl flex flex-col gap-1">
          <div className="text-[10px] font-black uppercase tracking-widest text-violet-400">
            Detected Location
          </div>
          <div className="text-[13px] text-neutral-200 font-medium leading-relaxed">
            {currentAddress}
          </div>
          <div className="text-[11px] text-neutral-500 font-mono">
            GPS: {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
          </div>
        </div>
      )}
    </div>
  );
}
