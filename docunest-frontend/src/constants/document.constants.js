import { Archive, CheckCircle, Edit3 } from 'lucide-react';

export const DOCUMENT_CATEGORIES = [
    'Onboarding',
    'Technical',
    'Security',
    'Administration',
    'Writing',
    'Support',
];

export const DOCUMENT_STATUSES = ['published', 'draft', 'archived'];

export const DOCUMENT_LIMITS = {
    titleMin: 3,
    titleMax: 120,
    contentMin: 10,
    contentMax: 20000,
    imageMaxBytes: 5 * 1024 * 1024,
    fileMaxBytes: 10 * 1024 * 1024,
};

export const DOCUMENT_STATUS_CONFIG = {
    published: { label: 'Published', icon: CheckCircle, bg: 'bg-emerald-500/15', text: 'text-emerald-400' },
    draft: { label: 'Draft', icon: Edit3, bg: 'bg-amber-500/15', text: 'text-amber-400' },
    archived: { label: 'Archived', icon: Archive, bg: 'bg-slate-500/15', text: 'text-slate-400' },
};
