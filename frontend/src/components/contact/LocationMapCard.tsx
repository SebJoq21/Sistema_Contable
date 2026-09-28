import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { CONTACT_SIDEBAR } from '../../data/content'

// Mapa regional sin pin (decisión 2026-09-27): Perú/Sudamérica con zoom bajo.
export default function LocationMapCard() {
  const mapRef = useRef<HTMLDivElement | null>(null)
  const mapInstance = useRef<L.Map | null>(null)

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return
    const map = L.map(mapRef.current, {
      center: [-9.19, -75.01],
      zoom: 5,
      scrollWheelZoom: false,
    })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">Colaboradores de OpenStreetMap</a>',
    }).addTo(map)
    mapInstance.current = map
    return () => {
      map.remove()
      mapInstance.current = null
    }
  }, [])

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E7E9EC] bg-white shadow-[0_10px_30px_rgba(21,34,56,0.06)]">
      <div ref={mapRef} className="z-0 h-64 w-full" />
      <div className="p-6">
        <p className="font-semibold text-[#152238]">{CONTACT_SIDEBAR.mapTitle}</p>
        <p className="mt-1 text-sm leading-relaxed text-[#5B6B7D]">
          {CONTACT_SIDEBAR.mapText}
        </p>
      </div>
    </div>
  )
}
