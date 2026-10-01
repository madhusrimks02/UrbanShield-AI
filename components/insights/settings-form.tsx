'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { Panel } from '@/components/dashboard/page-header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'

const notifications = [
  { id: 'critical', label: 'Critical findings', desc: 'Immediate alert when a critical hazard is detected' },
  { id: 'digest', label: 'Weekly digest', desc: 'Summary of trends and top locations every Monday' },
  { id: 'reports', label: 'Report ready', desc: 'Notify when a generated report is available' },
]

export function SettingsForm() {
  const [confidence, setConfidence] = useState(70)
  const [saved, setSaved] = useState(false)

  return (
    <form
      className="grid max-w-4xl gap-6"
      onSubmit={(e) => {
        e.preventDefault()
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
      }}
    >
      <Panel title="Profile">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="s-name">Full name</Label>
            <Input id="s-name" defaultValue="Alex Rivera" autoComplete="name" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="s-email">Email</Label>
            <Input id="s-email" type="email" defaultValue="alex.rivera@metro.gov" autoComplete="email" />
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <Label htmlFor="s-org">Organization</Label>
            <Input id="s-org" defaultValue="Metro Transit Authority" autoComplete="organization" />
          </div>
        </div>
      </Panel>

      <Panel title="Model" description="Tune detection sensitivity for your workspace">
        <div className="flex flex-col gap-6">
          <div>
            <div className="flex items-center justify-between">
              <Label id="conf-label">Minimum confidence threshold</Label>
              <span className="font-mono text-sm tabular-nums text-primary">{confidence}%</span>
            </div>
            <Slider
              aria-labelledby="conf-label"
              className="mt-3"
              min={30}
              max={95}
              step={1}
              value={[confidence]}
              onValueChange={(v: number | readonly number[]) => setConfidence(Array.isArray(v) ? v[0] : v)}
            />
            <p className="mt-2 text-xs text-muted-foreground">Detections below this confidence are hidden from results and reports.</p>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="api-url">Inference endpoint</Label>
            <Input id="api-url" placeholder="https://inference.your-city.gov/v1" className="font-mono text-xs" />
            <p className="text-xs text-muted-foreground">Point to your self-hosted Python (FastAPI) vision service. Leave empty to use UrbanShield Cloud.</p>
          </div>
        </div>
      </Panel>

      <Panel title="Notifications">
        <ul className="flex flex-col divide-y divide-border">
          {notifications.map((n, i) => (
            <li key={n.id} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
              <div>
                <Label htmlFor={`n-${n.id}`}>{n.label}</Label>
                <p className="mt-0.5 text-xs text-muted-foreground">{n.desc}</p>
              </div>
              <Switch id={`n-${n.id}`} defaultChecked={i !== 1} />
            </li>
          ))}
        </ul>
      </Panel>

      <div className="flex justify-end">
        <Button type="submit">
          {saved && <Check className="size-4" aria-hidden />}
          {saved ? 'Saved' : 'Save changes'}
        </Button>
      </div>
    </form>
  )
}
