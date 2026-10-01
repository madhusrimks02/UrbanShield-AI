import type {
  AnalysisRecord,
  SceneAnalysisResult,
  VideoAnalysisResult,
} from './types'

export const sampleScenes = [
  { id: 'intersection', name: '5th Ave Intersection', imageUrl: '/images/street-scene.png' },
  { id: 'sidewalk', name: 'Via Roma Corner', imageUrl: '/images/sidewalk-scene.png' },
  { id: 'night', name: 'Harbor Rd Crossing', imageUrl: '/images/night-crossing.png' },
] as const

export const intersectionAnalysis: SceneAnalysisResult = {
  id: 'AN-24817',
  sceneName: '5th Ave Intersection — Evening',
  imageUrl: '/images/street-scene.png',
  analyzedAt: '2026-10-01T18:42:00Z',
  modelVersion: 'us-vision-2.4 (YOLOv8-L + context head)',
  processingMs: 1840,
  overallRisk: 'high',
  riskScore: 72,
  safetyScore: 58,
  accessibilityScore: 64,
  detections: [
    { id: 'd1', label: 'Pedestrian group', category: 'pedestrian', confidence: 0.96, risk: 'medium', box: { x: 19.6, y: 48, width: 24.7, height: 14.5 } },
    { id: 'd2', label: 'Delivery van', category: 'vehicle', confidence: 0.94, risk: 'medium', box: { x: 53.8, y: 46.6, width: 7.3, height: 11.3 } },
    { id: 'd3', label: 'Pothole (water-filled)', category: 'road_hazard', confidence: 0.89, risk: 'high', box: { x: 16, y: 78, width: 17, height: 13 } },
    { id: 'd4', label: 'Parked scooters on path', category: 'accessibility_barrier', confidence: 0.91, risk: 'high', box: { x: 55.6, y: 62.5, width: 19, height: 17.5 } },
    { id: 'd5', label: 'Construction barrier', category: 'obstacle', confidence: 0.93, risk: 'critical', box: { x: 80.7, y: 54.7, width: 14, height: 16 } },
    { id: 'd6', label: 'Pedestrian', category: 'pedestrian', confidence: 0.88, risk: 'low', box: { x: 75.6, y: 69, width: 4.8, height: 20 } },
    { id: 'd7', label: 'Curb ramp (tactile)', category: 'infrastructure', confidence: 0.82, risk: 'low', box: { x: 64, y: 84, width: 13, height: 12 } },
  ],
  findings: [
    {
      id: 'f1',
      title: 'Sidewalk closure without accessible detour',
      detected: 'Construction barrier occupying ~85% of sidewalk width',
      confidence: 0.93,
      risk: 'critical',
      potentialRisk: 'Pedestrians, including wheelchair users, are forced into the active traffic lane to bypass the closure.',
      evidence: ['Barrier mask overlaps 85% of walkable surface', 'No detour signage detected within 25 m', 'Adjacent lane shows active vehicle flow'],
      mitigation: 'Install a protected temporary walkway with a curb ramp and clear detour signage at both approaches.',
      category: 'accessibility',
    },
    {
      id: 'f2',
      title: 'Micromobility blocking pedestrian path',
      detected: '6 scooters / mopeds parked across the curb approach',
      confidence: 0.91,
      risk: 'high',
      potentialRisk: 'Reduced clear path width (< 0.9 m) near the crossing; trip hazard for visually impaired pedestrians.',
      evidence: ['Clear width estimated at 0.8 m', 'Cluster located 2 m from crosswalk entry', 'Tactile paving partially occluded'],
      mitigation: 'Designate a marked micromobility parking corral set back from the crossing approach.',
      category: 'accessibility',
    },
    {
      id: 'f3',
      title: 'Water-filled pothole in travel lane',
      detected: 'Road surface defect ≈ 1.4 m diameter',
      confidence: 0.89,
      risk: 'high',
      potentialRisk: 'Sudden swerving by cyclists and vehicles; reflective water conceals depth in low light.',
      evidence: ['Surface discontinuity with specular reflection', 'Located in right-turn path of vehicles', 'Low ambient light (dusk)'],
      mitigation: 'Prioritize patch repair; place temporary warning cone until repaired.',
      category: 'safety',
    },
    {
      id: 'f4',
      title: 'High pedestrian density on crosswalk',
      detected: '18 pedestrians crossing simultaneously',
      confidence: 0.96,
      risk: 'medium',
      potentialRisk: 'Conflict with turning vehicles during peak hours; reduced driver sightlines.',
      evidence: ['Crowd density 1.2 ped/m² on crossing', 'Turning van within 6 m of crowd edge'],
      mitigation: 'Review signal timing for a leading pedestrian interval at peak hours.',
      category: 'safety',
    },
    {
      id: 'f5',
      title: 'Wet surface, low-light conditions',
      detected: 'Reflective road surface with dusk illumination',
      confidence: 0.84,
      risk: 'low',
      potentialRisk: 'Increased braking distance and glare on crosswalk markings.',
      evidence: ['Global specular highlight ratio 0.31', 'Luminance histogram skewed low'],
      mitigation: 'Verify street lighting levels meet crossing-illumination guidance.',
      category: 'safety',
    },
  ],
  explanation: [
    'A construction barrier blocks most of the sidewalk with no detected detour, pushing foot traffic toward an active lane.',
    'A cluster of parked scooters narrows the remaining clear path below accessible width near a crossing.',
    'A water-filled pothole sits within the turning path of vehicles during low-light conditions.',
    'High pedestrian density on the crosswalk combined with turning vehicles elevates conflict likelihood.',
  ],
}

export const sidewalkAnalysis: SceneAnalysisResult = {
  ...intersectionAnalysis,
  id: 'AN-24818',
  sceneName: 'Via Roma Corner — Daytime',
  imageUrl: '/images/sidewalk-scene.png',
  overallRisk: 'critical',
  riskScore: 81,
  safetyScore: 66,
  accessibilityScore: 38,
  detections: [
    { id: 's1', label: 'Wheelchair user', category: 'pedestrian', confidence: 0.95, risk: 'medium', box: { x: 36.3, y: 27.3, width: 17.8, height: 45 } },
    { id: 's2', label: 'E-scooters on footpath', category: 'accessibility_barrier', confidence: 0.92, risk: 'high', box: { x: 24, y: 28.6, width: 16.7, height: 29 } },
    { id: 's3', label: 'Waste bins blocking path', category: 'obstacle', confidence: 0.9, risk: 'high', box: { x: 46, y: 26.7, width: 15, height: 32 } },
    { id: 's4', label: 'Broken paving', category: 'road_hazard', confidence: 0.87, risk: 'high', box: { x: 16, y: 61, width: 40, height: 37 } },
    { id: 's5', label: 'No curb ramp', category: 'accessibility_barrier', confidence: 0.86, risk: 'critical', box: { x: 55, y: 55, width: 15, height: 36 } },
    { id: 's6', label: 'Faded crosswalk', category: 'infrastructure', confidence: 0.81, risk: 'medium', box: { x: 65.4, y: 43, width: 34.6, height: 51 } },
  ],
  explanation: [
    'A wheelchair user is approaching a corner with no detected curb ramp, making the crossing inaccessible.',
    'Waste bins and e-scooters jointly obstruct the clear path, leaving no compliant route around them.',
    'Cracked and displaced paving creates an uneven surface along the main approach.',
    'Crosswalk markings are significantly faded, reducing driver awareness of the crossing.',
  ],
}

export const nightAnalysis: SceneAnalysisResult = {
  ...intersectionAnalysis,
  id: 'AN-24819',
  sceneName: 'Harbor Rd Crossing — Night',
  imageUrl: '/images/night-crossing.png',
  overallRisk: 'high',
  riskScore: 69,
  safetyScore: 52,
  accessibilityScore: 71,
  detections: [
    { id: 'n1', label: 'Pedestrian on crossing', category: 'pedestrian', confidence: 0.86, risk: 'high', box: { x: 45.8, y: 41, width: 8.4, height: 30 } },
    { id: 'n2', label: 'Cyclist', category: 'pedestrian', confidence: 0.83, risk: 'medium', box: { x: 14.9, y: 41, width: 15.6, height: 28 } },
    { id: 'n3', label: 'Parked truck (sightline)', category: 'vehicle', confidence: 0.9, risk: 'high', box: { x: 54.9, y: 19.3, width: 26, height: 44.5 } },
    { id: 'n4', label: 'Low-output street light', category: 'infrastructure', confidence: 0.74, risk: 'medium', box: { x: 21, y: 6, width: 9, height: 37 } },
    { id: 'n5', label: 'Crosswalk (low contrast)', category: 'infrastructure', confidence: 0.8, risk: 'medium', box: { x: 3, y: 66, width: 88, height: 10 } },
  ],
  explanation: [
    'A parked truck occludes driver sightlines to the crosswalk entry.',
    'An unlit street light reduces illumination over the crossing area.',
    'A pedestrian and a cyclist are present in low-contrast conditions.',
  ],
}

export const sceneLibrary: Record<string, SceneAnalysisResult> = {
  intersection: intersectionAnalysis,
  sidewalk: sidewalkAnalysis,
  night: nightAnalysis,
}

export const overviewStats = [
  { label: 'Scenes Analyzed', value: '12,486', delta: '+8.2%', trend: 'up' as const },
  { label: 'Hazards Detected', value: '3,214', delta: '+4.1%', trend: 'up' as const },
  { label: 'Accessibility Issues', value: '1,872', delta: '-2.6%', trend: 'down' as const },
  { label: 'High-Risk Findings', value: '412', delta: '+1.3%', trend: 'up' as const },
]

export const activityData = [
  { day: 'Mon', scenes: 142, hazards: 38 },
  { day: 'Tue', scenes: 188, hazards: 51 },
  { day: 'Wed', scenes: 171, hazards: 44 },
  { day: 'Thu', scenes: 226, hazards: 63 },
  { day: 'Fri', scenes: 254, hazards: 71 },
  { day: 'Sat', scenes: 132, hazards: 29 },
  { day: 'Sun', scenes: 118, hazards: 24 },
]

export const riskDistribution = [
  { level: 'critical', count: 86, fill: 'var(--color-critical)' },
  { level: 'high', count: 326, fill: 'var(--color-high)' },
  { level: 'medium', count: 914, fill: 'var(--color-medium)' },
  { level: 'low', count: 1888, fill: 'var(--color-low)' },
]

export const hazardCategories = [
  { category: 'Road surface', count: 812 },
  { category: 'Obstructions', count: 694 },
  { category: 'Vehicle conflict', count: 541 },
  { category: 'Visibility', count: 437 },
  { category: 'Crossing design', count: 388 },
  { category: 'Lighting', count: 342 },
]

export const recentAlerts = [
  { id: 'al1', title: 'Sidewalk fully blocked by construction', location: '5th Ave & 42nd St', risk: 'critical' as const, time: '12 min ago' },
  { id: 'al2', title: 'Missing curb ramp at crossing', location: 'Via Roma corner', risk: 'critical' as const, time: '38 min ago' },
  { id: 'al3', title: 'Obstructed sightline at crosswalk', location: 'Harbor Rd', risk: 'high' as const, time: '1 h ago' },
  { id: 'al4', title: 'Pothole in turning path', location: 'Market St', risk: 'high' as const, time: '2 h ago' },
  { id: 'al5', title: 'Faded crosswalk markings', location: 'Elm & 3rd', risk: 'medium' as const, time: '4 h ago' },
]

export const hazardFrequency = [
  { month: 'Apr', roadSurface: 120, obstruction: 98, visibility: 64 },
  { month: 'May', roadSurface: 132, obstruction: 104, visibility: 71 },
  { month: 'Jun', roadSurface: 118, obstruction: 121, visibility: 58 },
  { month: 'Jul', roadSurface: 141, obstruction: 133, visibility: 62 },
  { month: 'Aug', roadSurface: 156, obstruction: 128, visibility: 77 },
  { month: 'Sep', roadSurface: 145, obstruction: 110, visibility: 83 },
]

export const sceneRiskBuckets = [
  { bucket: '0–20', scenes: 2140 },
  { bucket: '21–40', scenes: 3980 },
  { bucket: '41–60', scenes: 3512 },
  { bucket: '61–80', scenes: 2034 },
  { bucket: '81–100', scenes: 820 },
]

export const highRiskLocations = [
  { location: '5th Ave & 42nd St', district: 'Midtown', findings: 34, score: 84, risk: 'critical' as const },
  { location: 'Via Roma corner', district: 'Centro', findings: 27, score: 81, risk: 'critical' as const },
  { location: 'Harbor Rd crossing', district: 'Waterfront', findings: 22, score: 73, risk: 'high' as const },
  { location: 'Market St & 9th', district: 'Downtown', findings: 19, score: 70, risk: 'high' as const },
  { location: 'Elm & 3rd', district: 'Northside', findings: 14, score: 58, risk: 'medium' as const },
]

export const objectStats = [
  { object: 'Pedestrians', count: 48210, avgConfidence: 0.95 },
  { object: 'Vehicles', count: 36482, avgConfidence: 0.94 },
  { object: 'Micromobility', count: 9814, avgConfidence: 0.89 },
  { object: 'Barriers / cones', count: 6120, avgConfidence: 0.91 },
  { object: 'Road defects', count: 4388, avgConfidence: 0.86 },
  { object: 'Signage', count: 3904, avgConfidence: 0.88 },
]

export const accessibilityCategories = [
  { category: 'Blocked pathways', score: 52, issues: 482 },
  { category: 'Obstructions', score: 61, issues: 396 },
  { category: 'Unsafe pedestrian areas', score: 66, issues: 311 },
  { category: 'Crossing visibility', score: 58, issues: 274 },
  { category: 'Curb ramps & level access', score: 47, issues: 409 },
]

export const accessibilityBarriers = [
  { id: 'b1', barrier: 'No curb ramp at crossing', location: 'Via Roma corner', severity: 'critical' as const, confidence: 0.86, impact: 'Wheelchair, stroller users' },
  { id: 'b2', barrier: 'Sidewalk closure, no detour', location: '5th Ave & 42nd St', severity: 'critical' as const, confidence: 0.93, impact: 'All pedestrians' },
  { id: 'b3', barrier: 'Scooters narrowing clear path', location: '5th Ave & 42nd St', severity: 'high' as const, confidence: 0.91, impact: 'Visually impaired, wheelchair users' },
  { id: 'b4', barrier: 'Waste bins on footpath', location: 'Via Roma corner', severity: 'high' as const, confidence: 0.9, impact: 'Wheelchair users' },
  { id: 'b5', barrier: 'Faded crosswalk markings', location: 'Elm & 3rd', severity: 'medium' as const, confidence: 0.81, impact: 'All pedestrians' },
  { id: 'b6', barrier: 'Broken paving surface', location: 'Via Roma corner', severity: 'medium' as const, confidence: 0.87, impact: 'Older adults, cane users' },
]

export const accessibilityRecommendations = [
  { title: 'Install curb ramps at 9 corners', detail: 'Highest impact for wheelchair and stroller users across Centro district.', impact: 'High' },
  { title: 'Create micromobility parking corrals', detail: 'Relocate scooter parking at least 5 m from crossing approaches.', impact: 'High' },
  { title: 'Mandate accessible construction detours', detail: 'Require protected temporary walkways for sidewalk closures.', impact: 'High' },
  { title: 'Refresh crosswalk markings', detail: 'Prioritize crossings scoring below 60 on visibility.', impact: 'Medium' },
]

export const analysisHistory: AnalysisRecord[] = [
  { id: 'AN-24819', date: '2026-10-01', scene: 'Harbor Rd Crossing — Night', location: 'Waterfront', type: 'image', risk: 'high', safetyScore: 52, accessibilityScore: 71, status: 'completed' },
  { id: 'AN-24818', date: '2026-10-01', scene: 'Via Roma Corner — Daytime', location: 'Centro', type: 'image', risk: 'critical', safetyScore: 66, accessibilityScore: 38, status: 'review' },
  { id: 'AN-24817', date: '2026-10-01', scene: '5th Ave Intersection — Evening', location: 'Midtown', type: 'image', risk: 'high', safetyScore: 58, accessibilityScore: 64, status: 'completed' },
  { id: 'AN-24811', date: '2026-09-30', scene: 'Market St Corridor (video)', location: 'Downtown', type: 'video', risk: 'high', safetyScore: 61, accessibilityScore: 69, status: 'completed' },
  { id: 'AN-24806', date: '2026-09-30', scene: 'Elm & 3rd Crossing', location: 'Northside', type: 'image', risk: 'medium', safetyScore: 74, accessibilityScore: 70, status: 'completed' },
  { id: 'AN-24799', date: '2026-09-29', scene: 'Riverside Park Entrance', location: 'Riverside', type: 'image', risk: 'low', safetyScore: 88, accessibilityScore: 84, status: 'completed' },
  { id: 'AN-24792', date: '2026-09-29', scene: 'Central Station Forecourt (video)', location: 'Central', type: 'video', risk: 'medium', safetyScore: 72, accessibilityScore: 63, status: 'processing' },
  { id: 'AN-24785', date: '2026-09-28', scene: 'School Zone — Oak Ave', location: 'Westside', type: 'image', risk: 'high', safetyScore: 55, accessibilityScore: 67, status: 'completed' },
  { id: 'AN-24771', date: '2026-09-27', scene: 'Bus Stop 14B', location: 'Eastgate', type: 'image', risk: 'medium', safetyScore: 70, accessibilityScore: 58, status: 'completed' },
  { id: 'AN-24763', date: '2026-09-27', scene: 'Pier 3 Promenade', location: 'Waterfront', type: 'image', risk: 'low', safetyScore: 91, accessibilityScore: 89, status: 'completed' },
  { id: 'AN-24750', date: '2026-09-26', scene: 'Underpass — Rail Bridge', location: 'Industrial', type: 'image', risk: 'critical', safetyScore: 41, accessibilityScore: 45, status: 'failed' },
]

export const videoAnalysis: VideoAnalysisResult = {
  id: 'VA-1093',
  fileName: 'market-st-corridor.mp4',
  durationSec: 92,
  fps: 30,
  framesAnalyzed: 2760,
  overallRisk: 'high',
  safetyScore: 61,
  accessibilityScore: 69,
  timeline: Array.from({ length: 47 }, (_, i) => {
    const t = i * 2
    const base = 28 + 18 * Math.sin(i / 4) + (i > 14 && i < 20 ? 38 : 0) + (i > 32 && i < 37 ? 30 : 0)
    return { t, risk: Math.max(8, Math.min(96, Math.round(base))) }
  }),
  findings: [
    { timestamp: 6.4, frame: 192, label: 'Pedestrian enters crossing on red', risk: 'medium', confidence: 0.88, note: 'Signal phase inferred from traffic light state.' },
    { timestamp: 31.2, frame: 936, label: 'Near-miss: cyclist & turning car', risk: 'critical', confidence: 0.84, note: 'Trajectories intersect within 1.1 s TTC.' },
    { timestamp: 36.8, frame: 1104, label: 'Delivery van blocks bike lane', risk: 'high', confidence: 0.92, note: 'Cyclists diverted into traffic lane for 7 s.' },
    { timestamp: 52.0, frame: 1560, label: 'Scooter on sidewalk at speed', risk: 'medium', confidence: 0.81, note: 'Estimated 18 km/h among pedestrians.' },
    { timestamp: 68.6, frame: 2058, label: 'Pedestrian crowding at bus stop', risk: 'high', confidence: 0.9, note: 'Queue spills into cycle lane.' },
    { timestamp: 84.2, frame: 2526, label: 'Clear crossing, compliant flow', risk: 'low', confidence: 0.95, note: 'No conflicts detected in window.' },
  ],
  summary: [
    'Two peak-risk windows (28–40 s and 64–74 s) account for 71% of high-risk frames.',
    'Primary driver is vehicle–vulnerable road user conflict at the turning bay.',
    'Curbside loading behavior repeatedly displaces cyclists into general traffic.',
  ],
}
