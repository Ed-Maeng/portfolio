import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  TbBrandGithub,
  TbBrandLinkedin,
  TbCheck,
  TbCopy,
  TbFileText,
  TbMail,
} from 'react-icons/tb';
import { profile } from '../data/profile.ts';

export function CopyEmail({ icon }: { icon: ReactNode }) {
  const [message, setMessage] = useState('');
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage('Email copied');
    } catch {
      setMessage(profile.email);
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(''), 1800);
  };

  return (
    <button
      aria-label="Copy email"
      className="icon-button"
      onClick={copy}
      type="button"
    >
      {message ? <TbCheck /> : icon}
      <span className="tip" role="status">
        {message || 'Copy email'}
      </span>
    </button>
  );
}

const IconLink = ({
  children,
  href,
  label,
  shortcut,
}: {
  children: ReactNode;
  href: string;
  label: string;
  shortcut?: string;
}) => (
  <a
    aria-label={label}
    className="icon-button"
    href={href}
    rel="noreferrer"
    target="_blank"
  >
    {children}
    <span className="tip">
      {label}
      {shortcut && <kbd>{shortcut}</kbd>}
    </span>
  </a>
);

export const Actions = () => (
  <div className="actions">
    <CopyEmail icon={<TbMail />} />
    <IconLink href={profile.resume} label="Resume" shortcut="R">
      <TbFileText />
    </IconLink>
    <IconLink href={profile.github} label="GitHub">
      <TbBrandGithub />
    </IconLink>
    <IconLink href={profile.linkedin} label="LinkedIn">
      <TbBrandLinkedin />
    </IconLink>
  </div>
);

/** Also opens when the visitor presses R. */
export function ResumeButton() {
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const modified = event.ctrlKey || event.metaKey || event.altKey;
      if (event.key.toLowerCase() === 'r' && !modified && !event.repeat) {
        link.current?.click();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <a
      className="resume"
      href={profile.resume}
      ref={link}
      rel="noreferrer"
      target="_blank"
    >
      <TbFileText />
      View resume
      <kbd>R</kbd>
    </a>
  );
}

export const CopyIcon = TbCopy;
