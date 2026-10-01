export type RiskLevel = 'critical' | 'high' | 'medium' | 'low'

export type DetectionCategory =
  | 'pedestrian'
  | 'vehicle'
  | 'obstacle'
  | 'road_hazard'
  | 'accessibility_barrier'
  | 'infrastructure'

/** Bounding box expressed as percentages (0–100) of image width/height. */
export interface BoundingBox {
  x: number
  y: number
  width: number
  height: number
}

export interface Detection {
  id: string
  label: string
  category: DetectionCategory
  confidence: number
  risk: RiskLevel
  box: BoundingBox
}

export interface Finding {
  id: string
  title: string
  detected: string
  confidence: number
  risk: RiskLevel
  potentialRisk: string
  evidence: string[]
  mitigation: string
  category: 'safety' | 'accessibility'
}

export interface SceneAnalysisResult {
  id: string
  sceneName: string
  imageUrl: string
  analyzedAt: string
  modelVersion: string
  processingMs: number
  overallRisk: RiskLevel
  riskScore: number
  safetyScore: number
  accessibilityScore: number
  detections: Detection[]
  findings: Finding[]
  explanation: string[]
}

export interface VideoFrameFinding {
  timestamp: number
  frame: number
  label: string
  risk: RiskLevel
  confidence: number
  note: string
}

export interface VideoAnalysisResult {
  id: string
  fileName: string
  durationSec: number
  fps: number
  framesAnalyzed: number
  overallRisk: RiskLevel
  safetyScore: number
  accessibilityScore: number
  timeline: { t: number; risk: number }[]
  findings: VideoFrameFinding[]
  summary: string[]
}

export type AnalysisStatus = 'completed' | 'processing' | 'review' | 'failed'

export interface AnalysisRecord {
  id: string
  date: string
  scene: string
  location: string
  type: 'image' | 'video'
  risk: RiskLevel
  safetyScore: number
  accessibilityScore: number
  status: AnalysisStatus
}
