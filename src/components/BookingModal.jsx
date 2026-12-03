import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Calendar, Clock, Video, X, Check, Download, MessageCircle, Mail, Sparkles
} from 'lucide-react';
import { personalData } from '../portfolioData';
import { sanitizeInput, checkRateLimit } from '../utils/security';
import { trackEvent } from '../utils/analytics';

const TOPICS = [
  'Full-Stack / Web Application',
  'Mobile App (Android & iOS)',
  'Custom ERP / E-Commerce (Telebirr/CBE)',
  'Cybersecurity & OWASP Audit',
  'Technical Lead / Full-Time Role'
];

const SLOTS = [
  { label: '09:30 AM EAT', hour: 9, minute: 30 },
  { label: '11:00 AM EAT', hour: 11, minute: 0 },
  { label: '02:30 PM EAT', hour: 14, minute: 30 },
  { label: '04:30 PM EAT', hour: 16, minute: 30 }
];

const CHANNELS = ['Google Meet / Video', 'WhatsApp Call', 'Phone Call', 'Telegram'];

function buildUpcomingWeekdays(count = 7) {
  const days = [];
  const cursor = new Date();
  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) {
      const iso = cursor.toISOString().slice(0, 10);
      const label = cursor.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      });
      days.push({ iso, label });
    }
  }
  return days;
}

function downloadCalendarInvite({ dateIso, slot, topic, channel, name }) {
  const [y, m, d] = dateIso.split('-').map(Number);
  const startUtc = new Date(Date.UTC(y, m - 1, d, slot.hour - 3, slot.minute, 0));
  const endUtc = new Date(startUtc.getTime() + 15 * 60 * 1000);
  const fmt = (dt) => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Worku Fikadu Portfolio//Discovery Call//EN',
    'BEGIN:VEVENT',
    `UID:wf-call-${Date.now()}@goldmantech`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(startUtc)}`,
    `DTEND:${fmt(endUtc)}`,
    `SUMMARY:15-Min Discovery Call — Worku Fikadu (${topic})`,
    `DESCRIPTION:Topic: ${topic}\\nChannel: ${channel}\\nRequested by: ${name}\\nDirect Phone: ${personalData.contact.primaryPhone}`,
    `LOCATION:${channel}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Worku-Discovery-Call-${dateIso}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function BookingModal({ isOpen, onClose, defaultTopic = '' }) {
  const dates = useMemo(() => buildUpcomingWeekdays(6), []);
  const [topic, setTopic] = useState(defaultTopic || TOPICS[0]);
  const [dateIso, setDateIso] = useState(() => dates[0]?.iso || '');
  const [slotIdx, setSlotIdx] = useState(0);
  const [channel, setChannel] = useState(CHANNELS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    trackEvent('booking_modal_opened');

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedSlot = SLOTS[slotIdx] || SLOTS[0];
  const selectedDateObj = dates.find((d) => d.iso === dateIso) || dates[0];

  const handleBook = async (e) => {
    e.preventDefault();
    if (!checkRateLimit(3, 60000)) {
      setErrorMsg('Please wait a minute before submitting another call request.');
      return;
    }

    const cleanName = sanitizeInput(name);
    const cleanEmail = sanitizeInput(email);
    const cleanNotes = sanitizeInput(notes);
    if (!cleanName || !cleanEmail) {
      setErrorMsg('Please enter a valid name and email address.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);

    const summary =
      `15-Min Discovery Call Request:\n` +
      `• Topic: ${topic}\n` +
      `• Date & Time: ${selectedDateObj.label} (${selectedDateObj.iso}) at ${selectedSlot.label}\n` +
      `• Channel: ${channel}\n` +
      `• Contact: ${cleanName} (${cleanEmail})\n` +
      (cleanNotes ? `• Notes: ${cleanNotes}` : '');

    let delivered = false;
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: `Discovery Call Booking: ${topic} (${selectedDateObj.label})`,
          message: summary
        })
      });
      if (resp.ok) {
        const resJson = await resp.json();
        delivered = Boolean(resJson.delivered);
      }
    } catch {
      delivered = false;
    }

    setSubmitting(false);
    trackEvent('booking_submitted', topic);

    const whatsappDigits = personalData.contact.primaryPhone.replace(/[^0-9]/g, '');
    setConfirmed({
      delivered,
      dateIso: selectedDateObj.iso,
      dateLabel: selectedDateObj.label,
      slot: selectedSlot,
      topic,
      channel,
      name: cleanName,
      whatsappUrl: `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(`Hello Worku! ${summary}`)}`,
      mailtoUrl: `mailto:${personalData.contact.email}?subject=${encodeURIComponent(`Discovery Call: ${topic} (${selectedDateObj.label})`)}&body=${encodeURIComponent(summary)}`
    });
  };

  return createPortal(
    <div className="case-study-backdrop" onClick={onClose}>
      <div
        className="case-study-dialog card-glass booking-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Book a 15-Min Discovery Call"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="case-study-header">
          <div>
            <span className="project-category-tag">
              <Sparkles size={12} /> Schedule Consultation
            </span>
            <h3>Book a 15-Min Discovery Call</h3>
          </div>
          <button
            type="button"
            className="case-study-close-btn"
            onClick={onClose}
            aria-label="Close booking modal"
          >
            <X size={19} />
          </button>
        </div>

        <div className="case-study-body">
          {confirmed ? (
            <div className="success-banner">
              <Check size={34} className="text-emerald" />
              <h4>
                {confirmed.delivered ? 'Discovery Call Booked!' : 'Call Slot Prepared!'}
              </h4>
              <p>
                <strong>{confirmed.topic}</strong> on <strong>{confirmed.dateLabel}</strong> at{' '}
                <strong>{confirmed.slot.label}</strong> via <strong>{confirmed.channel}</strong>.
              </p>
              <div className="contact-handoff-actions">
                <button
                  type="button"
                  onClick={() => downloadCalendarInvite(confirmed)}
                  className="btn btn-primary btn-sm"
                >
                  <Download size={14} />
                  <span>Add to Calendar (.ics)</span>
                </button>
                <a
                  href={confirmed.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <MessageCircle size={14} />
                  <span>Confirm via WhatsApp</span>
                </a>
                <a href={confirmed.mailtoUrl} className="btn btn-outline btn-sm">
                  <Mail size={14} />
                  <span>Send Email Invite</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBook} className="booking-form">
              {errorMsg && (
                <div className="security-alert-box">
                  <span>⚠️ {errorMsg}</span>
                </div>
              )}

              <div className="booking-group">
                <label className="estimator-label">1. Call Topic</label>
                <div className="booking-chips-row">
                  {TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={`estimator-addon-chip ${topic === t ? 'active' : ''}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="booking-group">
                <label className="estimator-label"><Calendar size={13} /> 2. Preferred Weekday</label>
                <div className="booking-chips-row">
                  {dates.map((d) => (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setDateIso(d.iso)}
                      className={`estimator-addon-chip ${dateIso === d.iso ? 'active' : ''}`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="booking-two-col">
                <div className="booking-group">
                  <label className="estimator-label"><Clock size={13} /> 3. Time Slot (EAT)</label>
                  <div className="booking-chips-row">
                    {SLOTS.map((s, idx) => (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => setSlotIdx(idx)}
                        className={`estimator-addon-chip ${slotIdx === idx ? 'active' : ''}`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="booking-group">
                  <label className="estimator-label"><Video size={13} /> 4. Meeting Channel</label>
                  <div className="booking-chips-row">
                    {CHANNELS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setChannel(c)}
                        className={`estimator-addon-chip ${channel === c ? 'active' : ''}`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="booking-two-col">
                <div className="form-group">
                  <label htmlFor="booking-name">Your Name</label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    placeholder="e.g. Samuel Tadesse"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="booking-email">Your Email</label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="booking-notes">Quick Agenda (Optional)</label>
                <input
                  id="booking-notes"
                  type="text"
                  placeholder="Share project scope, timeline, or role details..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
                <Calendar size={16} />
                <span>{submitting ? 'Confirming Slot...' : 'Confirm 15-Min Call & Generate Invite'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
