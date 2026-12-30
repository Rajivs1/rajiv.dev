import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeftRight, Cloud, Cpu, Database, HardDrive, Server } from 'lucide-react';
import { CLOUD_LAB_TOPICS } from '../../data/experience';
import { Reveal, SectionHead } from '../ui/Reveal';

export function CloudLabSection() {
  const [mode, setMode] = useState<'identity' | 'virtualization'>('identity');

  return (
    <section id="cloud-lab" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead
        chapter="ch. 05"
        tag="hands-on labs"
        title={
          <>
            cloud &amp; <em className="italic text-[var(--accent)]">infrastructure</em> lab
          </>
        }
        lede="Practical exploration of Windows Server, Active Directory, Microsoft Entra ID synchronization, Hyper-V, and Storage Spaces Direct."
      />

      <Reveal className="glass-card-ghibli mb-6 p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              Interactive Architecture
            </p>
            <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
              {mode === 'identity'
                ? 'On-Premises Active Directory ↔ Microsoft Entra ID'
                : 'Hyper-V Cluster & Storage Spaces Direct (S2D)'}
            </h3>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMode('identity')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                mode === 'identity'
                  ? 'bg-gradient-to-r from-[#7c3aed] to-[#ff7eb3] text-white'
                  : 'border border-[var(--glass-border)] bg-[var(--glass)] text-[var(--ink)]'
              }`}
            >
              Identity Sync
            </button>
            <button
              type="button"
              onClick={() => setMode('virtualization')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                mode === 'virtualization'
                  ? 'bg-gradient-to-r from-[#7c3aed] to-[#ff7eb3] text-white'
                  : 'border border-[var(--glass-border)] bg-[var(--glass)] text-[var(--ink)]'
              }`}
            >
              Hyper-V &amp; S2D
            </button>
          </div>
        </div>

        {mode === 'identity' ? (
          <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-4">
              <div className="mb-2 flex items-center gap-2 font-semibold text-[var(--ink)]">
                <Server className="h-4 w-4 text-[var(--cyan)]" />
                <span>On-Premises Active Directory</span>
              </div>
              <ul className="space-y-1 text-xs text-[var(--ink-soft)]">
                <li>• Windows Server Domain Controller (DC)</li>
                <li>• Additional Domain Controller (ADC)</li>
                <li>• Workstation Domain Joining</li>
              </ul>
            </div>

            <div className="flex flex-col items-center gap-1.5 text-center">
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-strong)] text-[var(--accent)]"
              >
                <ArrowLeftRight className="h-5 w-5" />
              </motion.div>
              <p className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                Azure AD Connect / Cloud Sync
              </p>
              <p className="text-[11px] text-[var(--ink-soft)]">
                Hard Match &amp; Immutable ID
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-4">
              <div className="mb-2 flex items-center gap-2 font-semibold text-[var(--ink)]">
                <Cloud className="h-4 w-4 text-[var(--accent)]" />
                <span>Microsoft Entra ID</span>
              </div>
              <ul className="space-y-1 text-xs text-[var(--ink-soft)]">
                <li>• Hybrid Identity Synchronization</li>
                <li>• Cloud User &amp; Group Matching</li>
                <li>• Microsoft 365 &amp; Tenant Readiness</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-4">
              <div className="mb-1.5 flex items-center gap-2 font-semibold text-[var(--ink)]">
                <Cpu className="h-4 w-4 text-[var(--accent)]" />
                <span>Hyper-V Virtualization</span>
              </div>
              <p className="text-xs text-[var(--ink-soft)]">
                Virtualization host exploration, VM provisioning, and clustered compute nodes.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-4">
              <div className="mb-1.5 flex items-center gap-2 font-semibold text-[var(--ink)]">
                <Database className="h-4 w-4 text-[var(--cyan)]" />
                <span>Cluster Shared Volumes</span>
              </div>
              <p className="text-xs text-[var(--ink-soft)]">
                Shared storage namespace enabling cluster nodes to access VM files consistently.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-4">
              <div className="mb-1.5 flex items-center gap-2 font-semibold text-[var(--ink)]">
                <HardDrive className="h-4 w-4 text-[var(--accent-2)]" />
                <span>Storage Spaces Direct</span>
              </div>
              <p className="text-xs text-[var(--ink-soft)]">
                Software-defined storage pooling local drives across lab nodes into shared storage.
              </p>
            </div>
          </div>
        )}
      </Reveal>

      <div className="grid gap-5 md:grid-cols-3">
        {CLOUD_LAB_TOPICS.map((topic, i) => (
          <Reveal key={topic.id} delay={i * 0.06} className="glass-card-ghibli p-6">
            <span className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
              {topic.category}
            </span>
            <h3 className="font-display mt-3 text-xl font-semibold text-[var(--ink)]">
              {topic.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-soft)]">
              {topic.summary}
            </p>
            <ul className="mt-3 space-y-1 border-t border-[var(--glass-border)] pt-3 text-xs text-[var(--ink)]">
              {topic.concepts.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
