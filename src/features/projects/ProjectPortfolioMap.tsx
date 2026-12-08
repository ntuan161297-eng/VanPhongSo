import { useEffect, useMemo, useRef, useState } from 'react';
import { Button, Input, Segmented } from 'antd';
import { Home, Maximize2, Search } from 'lucide-react';
import L from 'leaflet';
import { Link } from 'react-router-dom';
import { fundingGroup, normalizeProjectText, projectDetailUrl, projectLocations } from '../../services/projectRegistry';
import type { RegistryProject } from '../../services/projectRegistry';
import { COMMUNE_ZONES, UNIFIED_PROVINCE_BORDER } from './communeBoundariesData';
import 'leaflet/dist/leaflet.css';

const center: [number, number] = [20.66, 106.26];
const layers = {
  satellite: ['https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', 'Ảnh vệ tinh © Google'],
  street: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png', '© OpenStreetMap contributors'],
  terrain: ['https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', 'Bản đồ địa hình © Google'],
};
const healthColors: Record<string, string> = { on_track: '#0e906a', at_risk: '#df8800', off_track: '#ca3550' };
const administrativeName = (label: string) => normalizeProjectText(label.trim()).replace(/^(tp\.?|thanh pho|thi tran|xa|phuong)\s+/, '');

export function ProjectPortfolioMap({ projects, expanded = false }: { projects: RegistryProject[]; expanded?: boolean }) {
  const [layer, setLayer] = useState<keyof typeof layers>('satellite');
  const [term, setTerm] = useState('');
  const [funding, setFunding] = useState('ALL');
  const [showZones, setShowZones] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);
  const mapElement = useRef<HTMLDivElement>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const shapeLayer = useRef<L.LayerGroup | null>(null);
  const pins = useRef<L.LayerGroup | null>(null);
  const visible = useMemo(() => {
    const query = normalizeProjectText(term.trim());
    return projects.filter(project => (funding === 'ALL' || fundingGroup(project) === funding) && normalizeProjectText(`${project.name} ${project.code}`).includes(query));
  }, [projects, funding, term]);
  const locations = useMemo(() => {
    const references = new Map<string, { name: string; center: [number, number]; projects: RegistryProject[] }>();
    const exact: RegistryProject[] = [];
    const unmatched: RegistryProject[] = [];
    for (const project of visible) {
      if (project.coordinates) {
        exact.push(project);
        continue;
      }
      const names = projectLocations(project).map(administrativeName);
      const matches = COMMUNE_ZONES.filter(zone => names.includes(administrativeName(zone.name)));
      if (!matches.length) unmatched.push(project);
      for (const zone of matches) {
        const reference = references.get(zone.id) ?? { name: zone.name, center: zone.center, projects: [] };
        reference.projects.push(project);
        references.set(zone.id, reference);
      }
    }
    return { exact, references: [...references].map(([id, location]) => ({ ...location, id })).sort((a, b) => b.projects.length - a.projects.length), unmatched };
  }, [visible]);

  useEffect(() => {
    if (!mapElement.current) return;
    const instance = L.map(mapElement.current, { zoomControl: false, scrollWheelZoom: false }).setView(center, 10);
    map.current = instance;
    shapeLayer.current = L.layerGroup().addTo(instance);
    pins.current = L.layerGroup().addTo(instance);
    L.control.zoom({ position: 'bottomright' }).addTo(instance);
    const resize = new ResizeObserver(() => instance.invalidateSize());
    resize.observe(mapElement.current);
    return () => { resize.disconnect(); map.current = null; instance.remove(); };
  }, []);

  useEffect(() => {
    const instance = map.current;
    if (!instance) return;
    const [url, attribution] = layers[layer];
    const tile = L.tileLayer(url, { attribution, maxZoom: 19 }).addTo(instance);
    tile.bringToBack();
    return () => { tile.remove(); };
  }, [layer]);

  useEffect(() => {
    const shapes = shapeLayer.current;
    if (!shapes) return;
    shapes.clearLayers();
    if (!showZones) return;
    L.polygon(UNIFIED_PROVINCE_BORDER, { color: '#9dc4ff', weight: 2, fillOpacity: 0.05, interactive: false }).addTo(shapes);
    COMMUNE_ZONES.forEach(zone => {
      L.polygon(zone.polygon, { color: '#86baff', weight: 1, fillOpacity: 0.09, interactive: false }).addTo(shapes);
    });
  }, [showZones]);

  useEffect(() => {
    const markers = pins.current;
    if (!markers) return;
    markers.clearLayers();
    for (const location of locations.references) {
      const label = document.createElement('span');
      label.textContent = `${location.name} · ${location.projects.length} dự án`;
      L.circleMarker(location.center, { color: '#ffffff', fillColor: '#175bbb', fillOpacity: 0.9, weight: 2, radius: 8 })
        .bindTooltip(label).on('click', () => setSelected(location.id)).addTo(markers);
    }
    for (const project of locations.exact) {
      const label = document.createElement('span');
      label.textContent = project.name;
      L.circleMarker(project.coordinates!, { color: '#ffffff', fillColor: healthColors[project.health] ?? '#526d93', fillOpacity: 1, weight: 2, radius: 9 })
        .bindTooltip(label).on('click', () => setSelected(project.id)).addTo(markers);
    }
  }, [locations]);

  const place = locations.references.find(location => location.id === selected);
  const exact = locations.exact.find(project => project.id === selected);
  const listed = place ? place.projects : exact ? [exact] : selected === 'unmatched' ? locations.unmatched : [];
  return <div className={`sn-map ${expanded ? 'sn-map-expanded' : ''}`} ref={wrapper}>
    <div className="sn-map-surface" ref={mapElement} aria-label="Bản đồ dự án Hưng Yên" />
    <div className="sn-map-toolbar sn-actions">
      <Button size="small" title="Về toàn tỉnh" aria-label="Về toàn tỉnh" icon={<Home size={15} />} onClick={() => map.current?.setView(center, 10)} />
      <Input size="small" aria-label="Tìm dự án trên bản đồ" prefix={<Search size={13} />} placeholder="Tìm dự án…" value={term} onChange={event => setTerm(event.target.value)} />
      <Segmented<keyof typeof layers> size="small" aria-label="Lớp bản đồ" value={layer} onChange={setLayer} options={[{ value: 'satellite', label: 'Vệ tinh' }, { value: 'street', label: 'Bản đồ' }, { value: 'terrain', label: 'Địa hình' }]} />
      <Segmented size="small" aria-label="Nguồn vốn" value={funding} onChange={setFunding} options={[{ value: 'ALL', label: `Tất cả (${projects.length})` }, { value: 'NSNN', label: 'NSNN' }, { value: 'NGOAI_NSNN', label: 'Ngoài NSNN' }]} />
      <Button size="small" type={showZones ? 'primary' : 'default'} onClick={() => setShowZones(!showZones)}>Địa giới</Button>
      <Button size="small" title="Toàn màn hình" aria-label="Toàn màn hình" icon={<Maximize2 size={15} />} onClick={() => {
        if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
        else void wrapper.current?.requestFullscreen().catch(() => {});
      }} />
    </div>
    <div className="sn-map-monitor">
      <strong>Giám sát theo địa bàn</strong>
      {locations.references.slice(0, 5).map(location => <button type="button" key={location.id} onClick={() => { setSelected(location.id); map.current?.setView(location.center, 12); }}>
        <span>{location.name}</span><b>{location.projects.length} dự án</b>
      </button>)}
      {!!locations.unmatched.length && <button type="button" onClick={() => setSelected('unmatched')}><span>Chưa định vị</span><b>{locations.unmatched.length} dự án</b></button>}
      {!visible.length && <span>Không có dự án phù hợp</span>}
      {!!listed.length && <div className="sn-map-selection"><strong>{place?.name || (exact ? 'Dự án' : 'Chưa định vị')}</strong>
        {listed.map(project => <Link key={project.id} to={projectDetailUrl(project.id)}>{project.name}</Link>)}
      </div>}
    </div>
    <div className="sn-map-legend"><strong>Chú thích bản đồ</strong><span><i style={{ background: '#175bbb' }} /> Tâm địa bàn tham chiếu</span>
      <span><i style={{ background: '#0e906a' }} /> Tọa độ dự án · đúng tiến độ</span><span><i style={{ background: '#df8800' }} /> Nguy cơ chậm</span>
      <span><i style={{ background: '#ca3550' }} /> Chậm tiến độ</span>{showZones && <small>Ranh giới hành chính minh họa</small>}
    </div>
  </div>;
}
