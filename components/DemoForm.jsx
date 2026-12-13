'use client';
import { useState } from 'react';
import { Arrow } from './Chrome';

export default function DemoForm() {
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState('Opens your email app with the brief filled in.');

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const err = {};
    if (!String(f.get('name')).trim()) err.name = true;
    if (!/^\S+@\S+\.\S+$/.test(String(f.get('email')))) err.email = true;
    setErrors(err);
    if (Object.keys(err).length) {
      setNote(err.email && !err.name ? 'Add a valid email so we can reply.' : 'Add your name and a valid email so we can reply.');
      return;
    }
    const body = `Name: ${f.get('name')}\nOrganisation: ${f.get('org') || '-'}\nEmail: ${f.get('email')}\nArea: ${f.get('topic')}\n\n${f.get('msg') || ''}`;
    window.location.href = `mailto:aeroxerp@gmail.com?subject=${encodeURIComponent('Demo request: ' + f.get('topic'))}&body=${encodeURIComponent(body)}`;
    setNote('Your email app should open now. If not, write to aeroxerp@gmail.com.');
  };

  return (
    <form className="tb-form" onSubmit={submit} noValidate data-reveal style={{ '--d': '0.1s' }}>
      <div className={`cell${errors.name ? ' err' : ''}`}>
        <label htmlFor="f-name">Name</label>
        <input id="f-name" name="name" autoComplete="name" required aria-invalid={!!errors.name} />
      </div>
      <div className="cell">
        <label htmlFor="f-org">Organisation</label>
        <input id="f-org" name="org" autoComplete="organization" />
      </div>
      <div className={`cell wide${errors.email ? ' err' : ''}`}>
        <label htmlFor="f-email">Email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} />
      </div>
      <div className="cell wide">
        <label htmlFor="f-topic">Area of interest</label>
        <select id="f-topic" name="topic">
          <option>Satellite systems &amp; ground terminals</option>
          <option>Radar &amp; antenna arrays</option>
          <option>Autonomous robotics</option>
          <option>AI software &amp; intelligent ERP</option>
          <option>Partnership / research</option>
        </select>
      </div>
      <div className="cell wide">
        <label htmlFor="f-msg">Mission brief</label>
        <textarea id="f-msg" name="msg" placeholder="What are you trying to achieve, and by when?" />
      </div>
      <div className="foot">
        <small role="status">{note}</small>
        <button className="btn btn-teal" type="submit">Book a Demo <Arrow /></button>
      </div>
    </form>
  );
}
