import { useMemo, useState, type ChangeEvent } from 'react';
import type { AccessibilityPreferences } from '@types';
import { saveAccessibilityPreferences } from '@services/storage';

interface ParentSettingsProps {
  accessibility: AccessibilityPreferences;
  onUpdateAccessibility: (preferences: AccessibilityPreferences) => void;
  onExportData: () => Promise<void>;
  onImportData: (file: File) => Promise<void>;
}

export default function ParentSettings({
  accessibility,
  onUpdateAccessibility,
  onExportData,
  onImportData
}: ParentSettingsProps): JSX.Element {
  const [localPrefs, setLocalPrefs] = useState(accessibility);
  const [importError, setImportError] = useState<string | null>(null);

  const handleSave = async () => {
    await saveAccessibilityPreferences(localPrefs.settings);
    onUpdateAccessibility(localPrefs);
  };

  const handleFileSelection = async (event: ChangeEvent<HTMLInputElement>) => {
    setImportError(null);
    const file = event.target.files?.[0];
    if (file) {
      try {
        await onImportData(file);
      } catch (error) {
        setImportError('Failed to import backup. Please choose a valid file.');
      }
    }
  };

  const togglePreference = (key: keyof Pick<AccessibilityPreferences, 'highContrast' | 'reduceAnimations' | 'largeTouchTargets' | 'showTextLabels'>) => {
    setLocalPrefs(prev => ({
      ...prev,
      [key]: !prev[key]
    } as AccessibilityPreferences));
  };

  const optionRows = useMemo(() => [
    { label: 'High contrast mode', key: 'highContrast' as const },
    { label: 'Reduce animation', key: 'reduceAnimations' as const },
    { label: 'Large touch targets', key: 'largeTouchTargets' as const },
    { label: 'Text labels always visible', key: 'showTextLabels' as const }
  ], []);

  return (
    <section className="space-y-4 rounded-card border border-sb-border bg-white p-4 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-sb-text">Parent settings</h2>
        <p className="text-sm text-sb-text-muted">Manage screen, accessibility, and data export options for the family.</p>
      </div>

      <div className="grid gap-3">
        {optionRows.map(option => (
          <label key={option.key} className="flex items-center justify-between rounded-button border border-sb-border bg-sb-bg-soft px-4 py-3">
            <span className="text-sm font-medium text-sb-text">{option.label}</span>
            <input
              type="checkbox"
              checked={localPrefs[option.key]}
              onChange={() => togglePreference(option.key)}
              className="h-5 w-5 accent-sb-primary"
            />
          </label>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-button bg-sb-primary px-4 py-3 text-white font-semibold shadow-md hover:bg-sb-primary-dark"
        >
          Save preferences
        </button>
        <button
          type="button"
          onClick={onExportData}
          className="rounded-button border border-sb-border bg-sb-bg-soft px-4 py-3 text-sb-text font-semibold"
        >
          Export backup
        </button>
      </div>

      <div className="space-y-2 rounded-button border border-sb-border bg-sb-bg-soft p-4">
        <p className="text-sm font-semibold text-sb-text">Import backup</p>
        <p className="text-sm text-sb-text-muted">Select a backup file exported from SenseBridge.</p>
        <input type="file" accept="application/json" onChange={handleFileSelection} className="w-full" />
        {importError && <p className="text-sm text-sb-danger">{importError}</p>}
      </div>
    </section>
  );
}
