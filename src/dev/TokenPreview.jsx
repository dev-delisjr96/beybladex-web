import { useState } from 'react'
import { Badge } from '../components/ui/primitives/Badge'
import { Button } from '../components/ui/primitives/Button'
import { Input } from '../components/ui/primitives/Input'
import { Modal } from '../components/ui/primitives/Modal'
import { Select } from '../components/ui/primitives/Select'
import { Tabs } from '../components/ui/primitives/Tabs'
import { Toast } from '../components/ui/primitives/Toast'
import styles from './TokenPreview.module.scss'

const NEUTRALS = ['black-950', 'black-900', 'black-800', 'black-700', 'black-600', 'black-500', 'gray-400', 'gray-300', 'gray-200', 'gray-100', 'white']
const TEALS = ['teal-100', 'teal-300', 'teal-400', 'teal-500', 'teal-600']
const MAGENTAS = ['magenta-100', 'magenta-300', 'magenta-400', 'magenta-500', 'magenta-600']
const SEMANTIC = ['success', 'warning', 'danger', 'info']
const TYPE_TOKENS = [
  'display-hero',
  'display-l',
  'h1',
  'h2',
  'h3',
  'h4',
  'body-l',
  'body-m',
  'body-s',
  'label',
  'caption',
  'data-lg',
  'data-md',
  'data-sm',
]
const SPACE_TOKENS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32]
const RADIUS_TOKENS = ['xs', 'sm', 'md', 'lg', 'pill']
const GLOW_TOKENS = ['teal-sm', 'teal-md', 'teal-lg', 'magenta-sm', 'magenta-md']

// This page is a temporary local visual-QA harness for the design-token/UI
// package (per the task's "lightweight local token-preview page" note).
// It is not the product app shell — routing/providers land in later tasks.
export function TokenPreview() {
  const [tabValue, setTabValue] = useState('base')
  const [modalOpen, setModalOpen] = useState(false)
  const [toastOpen, setToastOpen] = useState(true)

  return (
    <main className={styles.page}>
      <h1 className={styles.pageTitle}>Design Tokens & UI Primitives</h1>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Color — Neutral</h2>
        <div className={styles.swatchRow}>
          {NEUTRALS.map((name) => (
            <Swatch key={name} name={name} varName={`--color-${name}`} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Color — Teal (Base Line)</h2>
        <div className={styles.swatchRow}>
          {TEALS.map((name) => (
            <Swatch key={name} name={name} varName={`--color-${name}`} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Color — Magenta (CX Line)</h2>
        <div className={styles.swatchRow}>
          {MAGENTAS.map((name) => (
            <Swatch key={name} name={name} varName={`--color-${name}`} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Color — Semantic</h2>
        <div className={styles.swatchRow}>
          {SEMANTIC.map((name) => (
            <Swatch key={name} name={name} varName={`--color-${name}`} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Type Scale</h2>
        <div className={styles.typeStack}>
          {TYPE_TOKENS.map((token) => (
            <p key={token} className={styles.typeSample} style={{ '--sample-token': token }}>
              <span className={styles.typeLabel}>--type-{token}</span>
              <span className={cssTypeStyle(token)}>Build your beast — {token}</span>
            </p>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Spacing</h2>
        <div className={styles.spaceStack}>
          {SPACE_TOKENS.map((step) => (
            <div key={step} className={styles.spaceRow}>
              <span className={styles.typeLabel}>--space-{step}</span>
              <span className={styles.spaceBar} style={{ width: `var(--space-${step})` }} />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Radius</h2>
        <div className={styles.swatchRow}>
          {RADIUS_TOKENS.map((token) => (
            <div key={token} className={styles.radiusBox} style={{ borderRadius: `var(--radius-${token})` }}>
              {token}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Glow</h2>
        <div className={styles.swatchRow}>
          {GLOW_TOKENS.map((token) => (
            <div key={token} className={styles.glowBox} style={{ boxShadow: `var(--glow-${token})` }}>
              {token}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Button</h2>
        <div className={styles.componentGrid}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="secondary-cx">Secondary CX</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button selected>Selected</Button>
          <Button disabled>Disabled</Button>
          <Button error>Error</Button>
          <Button loading>Loading</Button>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Input</h2>
        <div className={styles.componentGrid}>
          <Input label="Default" placeholder="Search parts…" />
          <Input label="Selected" selected placeholder="Highlighted field" />
          <Input label="Disabled" disabled placeholder="Disabled field" />
          <Input label="Error" error errorMessage="Name is required" />
          <Input label="Loading" loading placeholder="Checking…" />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Select</h2>
        <div className={styles.componentGrid}>
          <Select
            label="Rule set"
            options={[
              { value: 'official', label: 'Official' },
              { value: 'ibna', label: 'IBNA' },
            ]}
          />
          <Select
            label="Error"
            error
            errorMessage="Choose a rule set"
            options={[{ value: 'official', label: 'Official' }]}
          />
          <Select label="Loading" loading options={[]} />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Badge</h2>
        <div className={styles.componentGrid}>
          <Badge variant="tag">Legal</Badge>
          <Badge variant="generation" accent="teal">
            Base
          </Badge>
          <Badge variant="generation" accent="magenta">
            CX
          </Badge>
          <Badge onClick={() => {}} selected>
            Selected filter
          </Badge>
          <Badge disabled>Disabled</Badge>
          <Badge error>Illegal</Badge>
          <Badge loading>Syncing</Badge>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Tabs (Base/CX segmented control)</h2>
        <div className={styles.componentGrid}>
          <Tabs
            items={[
              { value: 'base', label: 'Base' },
              { value: 'cx', label: 'CX' },
            ]}
            value={tabValue}
            onChange={setTabValue}
            variant={tabValue}
          />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Modal</h2>
        <div className={styles.componentGrid}>
          <Button onClick={() => setModalOpen(true)}>Open modal</Button>
        </div>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Deck legality" variant="selected">
          This deck passes every constraint for the active rule set.
        </Modal>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Toast</h2>
        <div className={styles.componentGrid}>
          <Button onClick={() => setToastOpen(true)}>Show toast</Button>
          <Toast
            open={toastOpen}
            onClose={() => setToastOpen(false)}
            variant="success"
            title="Build saved"
            description="Aero Pegasus is ready for your deck."
          />
        </div>
      </section>
    </main>
  )
}

function Swatch({ name, varName }) {
  return (
    <div className={styles.swatch}>
      <span className={styles.swatchColor} style={{ background: `var(${varName})` }} />
      <span className={styles.typeLabel}>{name}</span>
    </div>
  )
}

function cssTypeStyle(token) {
  return styles[`type-${token}`] || styles.typeDefault
}

export default TokenPreview
