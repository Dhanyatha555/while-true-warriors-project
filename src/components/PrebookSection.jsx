import { useState, useEffect } from 'react';
import {
  Ticket,
  Search,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Monitor,
  Sparkles,
  Calendar,
  ShieldCheck,
} from 'lucide-react';
import { GAME_INFO } from '../data/gameData';
import {
  loadBookings,
  createBooking,
  findBookingById,
  isValidEmail,
} from '../utils/bookingStorage';
import './PrebookSection.css';

export default function PrebookSection() {
  const [activeTab, setActiveTab] = useState('register');

  // Form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState('Steam');
  const [agreed, setAgreed] = useState(true);
  const [errors, setErrors] = useState({});

  // Confirmation & persisted bookings state
  const [confirmedRecord, setConfirmedRecord] = useState(null);
  const [savedBookings, setSavedBookings] = useState([]);
  const [copiedId, setCopiedId] = useState('');

  // Retrieval state
  const [lookupInput, setLookupInput] = useState('');
  const [lookupResult, setLookupResult] = useState(null);
  const [lookupError, setLookupError] = useState('');

  useEffect(() => {
    setSavedBookings(loadBookings());
  }, []);

  const validateForm = () => {
    const nextErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address (e.g., player@example.com).';
    }
    if (!platform || !['Steam', 'Epic Games Store'].includes(platform)) {
      nextErrors.platform = 'Please select Steam or Epic Games Store.';
    }
    if (!agreed) {
      nextErrors.agreed = 'Please confirm your simulated free pre-booking.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const { record, allBookings } = createBooking({ fullName, email, platform });
    setConfirmedRecord(record);
    setSavedBookings(allBookings);
    setLookupInput(record.bookingId);
    setLookupResult(record);
    setLookupError('');
    setFullName('');
    setEmail('');
    setErrors({});
  };

  const handleLookup = (e) => {
    e.preventDefault();
    const trimmed = lookupInput.trim();
    if (!trimmed) {
      setLookupResult(null);
      setLookupError('Please enter a Booking ID (e.g., SAL-2027-XXXXXX).');
      return;
    }

    const found = findBookingById(trimmed);
    if (found) {
      setLookupResult(found);
      setLookupError('');
    } else {
      setLookupResult(null);
      setLookupError(
        `No pre-booking found for "${trimmed.toUpperCase()}" in this browser's local storage.`
      );
    }
  };

  const handleCopyId = async (idToCopy) => {
    try {
      await navigator.clipboard.writeText(idToCopy);
      setCopiedId(idToCopy);
      setTimeout(() => setCopiedId(''), 2000);
    } catch {
      setCopiedId('');
    }
  };

  return (
    <section id="prebook" className="section section--alt prebook">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <Ticket size={14} aria-hidden="true" />
            Free Pre-Booking
          </span>
          <h2 className="section-title">Reserve Your Free Copy of Sprouts and Lands</h2>
          <p className="section-subtitle">
            Register your interest ahead of our {GAME_INFO.releaseDate} launch at{' '}
            {GAME_INFO.releaseTime}. Completely free—no payment or account required.
          </p>
        </div>

        <div className="prebook-tabs" role="tablist" aria-label="Pre-booking actions">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'register'}
            className={`prebook-tab ${activeTab === 'register' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            <Ticket size={17} aria-hidden="true" />
            <span>Pre-book Now</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'retrieve'}
            className={`prebook-tab ${activeTab === 'retrieve' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('retrieve')}
          >
            <Search size={17} aria-hidden="true" />
            <span>Retrieve Booking ({savedBookings.length})</span>
          </button>
        </div>

        <div className="prebook-grid">
          {/* Primary Interactive Panel */}
          <div className="prebook-main wood-panel">
            {activeTab === 'register' ? (
              confirmedRecord ? (
                <div className="booking-confirm" aria-live="polite">
                  <div className="booking-confirm__head">
                    <span className="booking-confirm__icon">
                      <CheckCircle2 size={28} aria-hidden="true" />
                    </span>
                    <div>
                      <span className="booking-confirm__tag">Pre-booking Confirmed</span>
                      <h3 className="booking-confirm__title">
                        Your Sprout Pass Is Reserved!
                      </h3>
                    </div>
                  </div>

                  <div className="booking-id-box">
                    <span className="booking-id-box__label">Your Unique Booking ID</span>
                    <div className="booking-id-box__row">
                      <strong className="booking-id-box__code">
                        {confirmedRecord.bookingId}
                      </strong>
                      <button
                        type="button"
                        className="pixel-btn pixel-btn--secondary booking-copy-btn"
                        onClick={() => handleCopyId(confirmedRecord.bookingId)}
                      >
                        {copiedId === confirmedRecord.bookingId ? (
                          <>
                            <Check size={15} aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={15} aria-hidden="true" />
                            <span>Copy ID</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <dl className="booking-summary">
                    <div>
                      <dt>Full Name</dt>
                      <dd>{confirmedRecord.fullName}</dd>
                    </div>
                    <div>
                      <dt>Email Address</dt>
                      <dd>{confirmedRecord.email}</dd>
                    </div>
                    <div>
                      <dt>Preferred Platform</dt>
                      <dd>{confirmedRecord.platform}</dd>
                    </div>
                    <div>
                      <dt>Edition &amp; Price</dt>
                      <dd>Standard Launch Edition · {confirmedRecord.price}</dd>
                    </div>
                    <div>
                      <dt>Launch Schedule</dt>
                      <dd>
                        {confirmedRecord.releaseDate} · {confirmedRecord.releaseTime}
                      </dd>
                    </div>
                  </dl>

                  <p className="booking-note">
                    <ShieldCheck size={16} aria-hidden="true" />
                    <span>
                      Saved locally in this browser&apos;s <code>localStorage</code>. Keep your
                      Booking ID to view your reservation anytime on this browser and device.
                    </span>
                  </p>

                  <div className="booking-confirm__actions">
                    <button
                      type="button"
                      className="pixel-btn pixel-btn--primary"
                      onClick={() => setActiveTab('retrieve')}
                    >
                      <Search size={16} aria-hidden="true" />
                      <span>Verify in Booking Lookup</span>
                    </button>
                    <button
                      type="button"
                      className="pixel-btn pixel-btn--secondary"
                      onClick={() => setConfirmedRecord(null)}
                    >
                      <span>Create Another Pre-booking</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form className="prebook-form" onSubmit={handleSubmit} noValidate>
                  <div className="prebook-form__header">
                    <h3>Player Pre-booking Form</h3>
                    <span className="prebook-free-pill">100% Free · Simulated Reservation</span>
                  </div>

                  <div className="form-field">
                    <label htmlFor="prebook-fullname">Full Name *</label>
                    <input
                      id="prebook-fullname"
                      name="fullName"
                      type="text"
                      placeholder="e.g., Maya Lin"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      required
                    />
                    {errors.fullName && (
                      <span className="form-error" role="alert">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.fullName}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="prebook-email">Email Address *</label>
                    <input
                      id="prebook-email"
                      name="email"
                      type="email"
                      placeholder="e.g., maya@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      required
                    />
                    {errors.email && (
                      <span className="form-error" role="alert">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <fieldset className="form-field form-fieldset">
                    <legend>Preferred Platform *</legend>
                    <div className="platform-choices">
                      {GAME_INFO.platforms.map((plat) => (
                        <label
                          key={plat}
                          className={`platform-choice ${platform === plat ? 'is-selected' : ''}`}
                        >
                          <input
                            type="radio"
                            name="platform"
                            value={plat}
                            checked={platform === plat}
                            onChange={() => {
                              setPlatform(plat);
                              if (errors.platform) setErrors((prev) => ({ ...prev, platform: '' }));
                            }}
                          />
                          <Monitor size={18} aria-hidden="true" />
                          <span>{plat}</span>
                        </label>
                      ))}
                    </div>
                    {errors.platform && (
                      <span className="form-error" role="alert">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.platform}
                      </span>
                    )}
                  </fieldset>

                  <label className="form-checkbox">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => {
                        setAgreed(e.target.checked);
                        if (errors.agreed) setErrors((prev) => ({ ...prev, agreed: '' }));
                      }}
                    />
                    <span>
                      Confirm my free pre-booking for <strong>Sprouts and Lands</strong> (stored
                      locally in this browser; no real email or payment is processed).
                    </span>
                  </label>
                  {errors.agreed && (
                    <span className="form-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      {errors.agreed}
                    </span>
                  )}

                  <button type="submit" className="pixel-btn pixel-btn--primary prebook-submit">
                    <Sparkles size={17} aria-hidden="true" />
                    <span>Complete Free Pre-booking</span>
                  </button>
                </form>
              )
            ) : (
              <div className="booking-lookup">
                <div className="prebook-form__header">
                  <h3>Retrieve Your Pre-booking</h3>
                  <span className="prebook-free-pill">Browser Storage Lookup</span>
                </div>

                <p className="booking-lookup__intro">
                  Enter the Booking ID you received after pre-booking (for example,{' '}
                  <code>SAL-2027-XXXXXX</code>). Records are stored in this browser&apos;s{' '}
                  <code>localStorage</code> and persist after closing and reopening.
                </p>

                <form className="lookup-form" onSubmit={handleLookup}>
                  <label htmlFor="lookup-booking-id" className="sr-only">
                    Booking ID
                  </label>
                  <input
                    id="lookup-booking-id"
                    type="text"
                    placeholder="Enter Booking ID (e.g., SAL-2027-A1B2C3)"
                    value={lookupInput}
                    onChange={(e) => setLookupInput(e.target.value)}
                  />
                  <button type="submit" className="pixel-btn pixel-btn--primary">
                    <Search size={16} aria-hidden="true" />
                    <span>Find Booking</span>
                  </button>
                </form>

                {lookupError && (
                  <div className="lookup-alert lookup-alert--error" role="alert">
                    <AlertCircle size={18} aria-hidden="true" />
                    <span>{lookupError}</span>
                  </div>
                )}

                {lookupResult && (
                  <div className="lookup-result" aria-live="polite">
                    <div className="lookup-result__head">
                      <span className="lookup-result__badge">
                        <CheckCircle2 size={15} aria-hidden="true" />
                        Valid Reservation Found
                      </span>
                      <strong>{lookupResult.bookingId}</strong>
                    </div>

                    <dl className="booking-summary">
                      <div>
                        <dt>Full Name</dt>
                        <dd>{lookupResult.fullName}</dd>
                      </div>
                      <div>
                        <dt>Email Address</dt>
                        <dd>{lookupResult.email}</dd>
                      </div>
                      <div>
                        <dt>Preferred Platform</dt>
                        <dd>{lookupResult.platform}</dd>
                      </div>
                      <div>
                        <dt>Price</dt>
                        <dd>{lookupResult.price}</dd>
                      </div>
                      <div>
                        <dt>Booked On</dt>
                        <dd>{new Date(lookupResult.createdAt).toLocaleString()}</dd>
                      </div>
                    </dl>
                  </div>
                )}

                {savedBookings.length > 0 && (
                  <div className="recent-bookings">
                    <span className="recent-bookings__title">
                      Saved on this browser ({savedBookings.length}):
                    </span>
                    <div className="recent-bookings__chips">
                      {savedBookings.slice(0, 5).map((item) => (
                        <button
                          key={item.bookingId}
                          type="button"
                          className="recent-chip"
                          onClick={() => {
                            setLookupInput(item.bookingId);
                            setLookupResult(item);
                            setLookupError('');
                          }}
                        >
                          {item.bookingId} · {item.platform}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Info Sidebar */}
          <aside className="prebook-aside wood-panel--dark" aria-label="Pre-booking Details">
            <div className="prebook-aside__header">
              <img
                src="./assets/characters/honey-front.png"
                alt="Honey companion mascot"
                className="pixel-art prebook-aside__mascot"
              />
              <div>
                <span className="prebook-aside__kicker">Official Launch Pass</span>
                <h3>What Your Pre-booking Includes</h3>
              </div>
            </div>

            <ul className="prebook-aside__list">
              <li>
                <Calendar size={17} aria-hidden="true" />
                <span>
                  Launch reminder details for <strong>{GAME_INFO.releaseDate}</strong> at{' '}
                  <strong>{GAME_INFO.releaseTime}</strong>.
                </span>
              </li>
              <li>
                <Monitor size={17} aria-hidden="true" />
                <span>
                  Choose your preferred storefront: <strong>Steam</strong> or{' '}
                  <strong>Epic Games Store</strong>.
                </span>
              </li>
              <li>
                <Sparkles size={17} aria-hidden="true" />
                <span>
                  Instant unique reference ID (<code>SAL-2027-XXXXXX</code>) saved in browser{' '}
                  <code>localStorage</code>.
                </span>
              </li>
              <li>
                <ShieldCheck size={17} aria-hidden="true" />
                <span>
                  <strong>100% Free to Play:</strong> No paid editions, no credit card, and no
                  external server storage.
                </span>
              </li>
            </ul>

            <div className="prebook-aside__note">
              <strong>Note:</strong> Because this is a frontend-only simulated pre-booking system,
              records are stored locally in your browser and can be retrieved on this same browser
              and device.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

