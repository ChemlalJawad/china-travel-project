import { useState, useMemo } from 'react';
import { countryConfig } from '../../../data/spotsConfig';

// Parse Google Maps URL to extract coordinates and name
function parseGoogleMapsUrl(url) {
  try {
    let lat = null, lng = null, name = '';

    // Format: @lat,lng
    const atMatch = url.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*)/);
    if (atMatch) {
      lat = parseFloat(atMatch[1]);
      lng = parseFloat(atMatch[2]);
    }

    // Format: q=lat,lng
    const qMatch = url.match(/[?&]q=(-?\d+\.?\d*),(-?\d+\.?\d*)/);
    if (qMatch && !lat) {
      lat = parseFloat(qMatch[1]);
      lng = parseFloat(qMatch[2]);
    }

    // Format: ll=lat,lng
    const llMatch = url.match(/[?&]ll=(-?\d+\.?\d*),(-?\d+\.?\d*)/);
    if (llMatch && !lat) {
      lat = parseFloat(llMatch[1]);
      lng = parseFloat(llMatch[2]);
    }

    // Format: !3d{lat}!4d{lng}
    const dMatch = url.match(/!3d(-?\d+\.?\d*)!4d(-?\d+\.?\d*)/);
    if (dMatch && !lat) {
      lat = parseFloat(dMatch[1]);
      lng = parseFloat(dMatch[2]);
    }

    // Extract place name from URL
    const placeMatch = url.match(/place\/([^/@]+)/);
    if (placeMatch) {
      name = decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
    }

    if (lat && lng && !isNaN(lat) && !isNaN(lng)) {
      return { lat, lng, name, success: true };
    }

    return { success: false, error: 'Coordonnees non trouvees' };
  } catch (e) {
    return { success: false, error: 'URL invalide' };
  }
}

// Parse multiple lines of data (URLs or "name|lat|lng" format)
function parseMultipleLines(text) {
  const lines = text.split('\n').filter(l => l.trim());
  const results = [];

  for (const line of lines) {
    const trimmed = line.trim();

    // Check if it's a pipe-separated format: name|lat|lng
    if (trimmed.includes('|')) {
      const parts = trimmed.split('|').map(p => p.trim());
      if (parts.length >= 3) {
        const lat = parseFloat(parts[1]);
        const lng = parseFloat(parts[2]);
        if (!isNaN(lat) && !isNaN(lng)) {
          results.push({
            name: parts[0],
            lat,
            lng,
            cuisine: parts[3] || '',
            success: true
          });
          continue;
        }
      }
    }

    // Check if it's a tab-separated format: name\tlat\tlng
    if (trimmed.includes('\t')) {
      const parts = trimmed.split('\t').map(p => p.trim());
      if (parts.length >= 3) {
        const lat = parseFloat(parts[1]);
        const lng = parseFloat(parts[2]);
        if (!isNaN(lat) && !isNaN(lng)) {
          results.push({
            name: parts[0],
            lat,
            lng,
            cuisine: parts[3] || '',
            success: true
          });
          continue;
        }
      }
    }

    // Try parsing as Google Maps URL
    if (trimmed.includes('google') || trimmed.includes('goo.gl') || trimmed.includes('maps')) {
      const parsed = parseGoogleMapsUrl(trimmed);
      if (parsed.success) {
        results.push(parsed);
      }
    }
  }

  return results;
}

export default function AddSpotModal({ isOpen, onClose, onAddSpot, onAddMultipleSpots, currentCountry }) {
  const [mode, setMode] = useState('single'); // 'single' or 'batch'
  const [url, setUrl] = useState('');
  const [batchText, setBatchText] = useState('');
  const [name, setName] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [country, setCountry] = useState(currentCountry);
  const [city, setCity] = useState('');
  const [folder, setFolder] = useState('');
  const [coords, setCoords] = useState(null);
  const [parsedSpots, setParsedSpots] = useState([]);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);

  const config = countryConfig[country];

  const cities = useMemo(() => {
    return config?.cityFilters?.filter(c => c.id !== 'all') || [];
  }, [config]);

  const folders = useMemo(() => {
    return config?.filters?.filter(f => f.id !== 'all') || [];
  }, [config]);

  const handleUrlParse = () => {
    const result = parseGoogleMapsUrl(url);
    if (result.success) {
      setCoords({ lat: result.lat, lng: result.lng });
      if (result.name && !name) {
        setName(result.name);
      }
      setError('');
      setStep(2);
    } else {
      setError(result.error);
      setCoords(null);
    }
  };

  const handleBatchParse = () => {
    const results = parseMultipleLines(batchText);
    if (results.length > 0) {
      setParsedSpots(results);
      setError('');
      setStep(2);
    } else {
      setError('Aucune adresse valide trouvee. Formats acceptes:\n- URLs Google Maps\n- nom|lat|lng\n- nom\\tlat\\tlng');
    }
  };

  const handleSingleSubmit = async () => {
    if (!name.trim()) { setError('Le nom est requis'); return; }
    if (!city) { setError('Selectionne une ville'); return; }
    if (!folder) { setError('Selectionne une categorie'); return; }
    if (!coords) { setError('Coordonnees manquantes'); return; }

    const newSpot = {
      name: name.trim(),
      cuisine: cuisine.trim() || folder,
      lat: coords.lat,
      lng: coords.lng,
      folder,
      city
    };

    setSaving(true);
    try {
      await onAddSpot(country, newSpot);
      handleReset();
      onClose();
    } catch {
      setError('Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  const handleBatchSubmit = async () => {
    if (!city) { setError('Selectionne une ville'); return; }
    if (!folder) { setError('Selectionne une categorie'); return; }
    if (parsedSpots.length === 0) { setError('Aucun lieu a ajouter'); return; }

    const newSpots = parsedSpots.map(spot => ({
      name: spot.name || 'Sans nom',
      cuisine: spot.cuisine || folder,
      lat: spot.lat,
      lng: spot.lng,
      folder,
      city
    }));

    setSaving(true);
    try {
      await onAddMultipleSpots(country, newSpots);
      handleReset();
      onClose();
    } catch {
      setError('Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setUrl('');
    setBatchText('');
    setName('');
    setCuisine('');
    setCity('');
    setFolder('');
    setCoords(null);
    setParsedSpots([]);
    setError('');
    setStep(1);
  };

  if (!isOpen) return null;

  return (
    <div className="fm-modal-overlay" onClick={onClose}>
      <div className="fm-modal fm-modal-large" onClick={e => e.stopPropagation()}>
        <div className="fm-modal-header">
          <h3>Ajouter des lieux</h3>
          <button className="fm-modal-close" onClick={onClose}>×</button>
        </div>

        <div className="fm-modal-body">
          {/* Mode selector */}
          <div className="fm-mode-selector">
            <button
              className={`fm-mode-btn ${mode === 'single' ? 'active' : ''}`}
              onClick={() => { setMode('single'); handleReset(); }}
            >
              📍 Un lieu
            </button>
            <button
              className={`fm-mode-btn ${mode === 'batch' ? 'active' : ''}`}
              onClick={() => { setMode('batch'); handleReset(); }}
            >
              📋 Import liste
            </button>
          </div>

          {mode === 'single' ? (
            <>
              {/* Single mode - Step 1: URL */}
              <div className={`fm-form-step ${step >= 1 ? 'active' : ''}`}>
                <label className="fm-label">
                  <span className="fm-label-num">1</span>
                  URL Google Maps
                </label>
                <div className="fm-input-group">
                  <input
                    type="text"
                    className="fm-input"
                    placeholder="https://www.google.com/maps/place/..."
                    value={url}
                    onChange={e => setUrl(e.target.value)}
                  />
                  <button
                    className="fm-btn fm-btn-parse"
                    onClick={handleUrlParse}
                    disabled={!url.trim()}
                  >
                    Extraire
                  </button>
                </div>
                {coords && (
                  <div className="fm-coords-badge">
                    📍 {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
                  </div>
                )}
              </div>

              {/* Single mode - Step 2: Details */}
              {step >= 2 && (
                <div className="fm-form-step active">
                  <label className="fm-label">
                    <span className="fm-label-num">2</span>
                    Details du lieu
                  </label>

                  <input
                    type="text"
                    className="fm-input"
                    placeholder="Nom du lieu"
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />

                  <input
                    type="text"
                    className="fm-input"
                    placeholder="Cuisine / Type (optionnel)"
                    value={cuisine}
                    onChange={e => setCuisine(e.target.value)}
                  />

                  <div className="fm-select-row">
                    <div className="fm-select-group">
                      <label>Pays</label>
                      <select
                        className="fm-select"
                        value={country}
                        onChange={e => {
                          setCountry(e.target.value);
                          setCity('');
                          setFolder('');
                        }}
                      >
                        <option value="china">🇨🇳 Chine</option>
                        <option value="japan">🇯🇵 Japon</option>
                      </select>
                    </div>

                    <div className="fm-select-group">
                      <label>Ville</label>
                      <select
                        className="fm-select"
                        value={city}
                        onChange={e => setCity(e.target.value)}
                      >
                        <option value="">Choisir...</option>
                        {cities.map(c => (
                          <option key={c.id} value={c.id}>{c.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="fm-select-group full">
                    <label>Categorie</label>
                    <select
                      className="fm-select"
                      value={folder}
                      onChange={e => setFolder(e.target.value)}
                    >
                      <option value="">Choisir...</option>
                      {folders.map(f => (
                        <option key={f.id} value={f.id}>{f.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Batch mode - Step 1: Paste data */}
              <div className={`fm-form-step ${step >= 1 ? 'active' : ''}`}>
                <label className="fm-label">
                  <span className="fm-label-num">1</span>
                  Coller les donnees
                </label>
                <div className="fm-help-text">
                  Formats acceptes (une ligne par lieu):
                  <br />• URLs Google Maps completes
                  <br />• <code>nom|lat|lng</code> ou <code>nom|lat|lng|cuisine</code>
                </div>
                <textarea
                  className="fm-textarea"
                  placeholder="Coller ici les URLs ou donnees..."
                  value={batchText}
                  onChange={e => setBatchText(e.target.value)}
                  rows={6}
                />
                <button
                  className="fm-btn fm-btn-parse fm-btn-full"
                  onClick={handleBatchParse}
                  disabled={!batchText.trim()}
                >
                  Analyser ({batchText.split('\n').filter(l => l.trim()).length} lignes)
                </button>
              </div>

              {/* Batch mode - Step 2: Configure */}
              {step >= 2 && (
                <div className="fm-form-step active">
                  <label className="fm-label">
                    <span className="fm-label-num">2</span>
                    {parsedSpots.length} lieu(x) detecte(s)
                  </label>

                  <div className="fm-parsed-list">
                    {parsedSpots.slice(0, 5).map((spot, i) => (
                      <div key={i} className="fm-parsed-item">
                        <span className="fm-parsed-name">{spot.name || `Lieu ${i + 1}`}</span>
                        <span className="fm-parsed-coords">
                          {spot.lat.toFixed(4)}, {spot.lng.toFixed(4)}
                        </span>
                      </div>
                    ))}
                    {parsedSpots.length > 5 && (
                      <div className="fm-parsed-more">
                        +{parsedSpots.length - 5} autres...
                      </div>
                    )}
                  </div>

                  <div className="fm-select-row">
                    <div className="fm-select-group">
                      <label>Pays</label>
                      <select
                        className="fm-select"
                        value={country}
                        onChange={e => {
                          setCountry(e.target.value);
                          setCity('');
                          setFolder('');
                        }}
                      >
                        <option value="china">🇨🇳 Chine</option>
                        <option value="japan">🇯🇵 Japon</option>
                      </select>
                    </div>

                    <div className="fm-select-group">
                      <label>Ville</label>
                      <select
                        className="fm-select"
                        value={city}
                        onChange={e => setCity(e.target.value)}
                      >
                        <option value="">Choisir...</option>
                        {cities.map(c => (
                          <option key={c.id} value={c.id}>{c.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="fm-select-group full">
                    <label>Categorie (pour tous)</label>
                    <select
                      className="fm-select"
                      value={folder}
                      onChange={e => setFolder(e.target.value)}
                    >
                      <option value="">Choisir...</option>
                      {folders.map(f => (
                        <option key={f.id} value={f.id}>{f.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </>
          )}

          {error && <div className="fm-error">{error}</div>}
        </div>

        <div className="fm-modal-footer">
          <button className="fm-btn fm-btn-secondary" onClick={handleReset}>
            Reset
          </button>
          <button
            className="fm-btn fm-btn-primary"
            onClick={mode === 'single' ? handleSingleSubmit : handleBatchSubmit}
            disabled={step < 2 || saving}
          >
            {saving ? 'Sauvegarde...' : mode === 'single' ? 'Ajouter' : `Ajouter ${parsedSpots.length} lieu(x)`}
          </button>
        </div>
      </div>
    </div>
  );
}
