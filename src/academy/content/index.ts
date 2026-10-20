// IT-Techniker Akademie catalog. SERVER-ONLY: imported by api/academy.ts (and tests), never by client code
// (guarded by src/test/academy-content.test.ts) — so the content is only delivered to authorised members.
import type { AcademyCatalog, AcademyModule } from '../types.js';
import { WINDOWS_LESSONS } from './windows.js';
import { NETWORK_LESSONS } from './network.js';
import { ENTRA_LESSONS } from './entra.js';
import { M365_LESSONS } from './m365.js';
import { AD_LESSONS } from './ad.js';
import { SUPPORT_LESSONS } from './support.js';
import { SCENARIOS } from './scenarios.js';
import { LABS } from './labs.js';

export const ACADEMY_VERSION = 1;

const MODULES: AcademyModule[] = [
  {
    id: 'm1-windows',
    order: 1,
    title: 'Windows 11 Administration',
    titleTr: 'Windows 11 yönetimi',
    summary: 'Geräte-Manager, Ereignisanzeige, Task-Manager, Dienste, Anmeldeinformationen und PowerShell.',
    topics: ['Systemsteuerung und Einstellungen', 'Geräte-Manager', 'Ereignisanzeige', 'Task-Manager', 'Windows-Dienste', 'Anmeldeinformationsverwaltung', 'Benutzerkonten', 'PowerShell', 'Windows-Updates', 'Treiberprobleme'],
    status: 'ready',
    lessonIds: WINDOWS_LESSONS.map((l) => l.id),
  },
  {
    id: 'm2-network',
    order: 2,
    title: 'Netzwerktechnik',
    titleTr: 'Ağ teknolojisi',
    summary: 'IP-Adressen, Subnetze, DHCP, DNS, Diagnose mit ping/tracert/Test-NetConnection, Firewall und VPN.',
    topics: ['IP-Adressen und Subnetze', 'DNS und DHCP', 'TCP/IP', 'Router und Switches', 'LAN, WLAN und VLAN', 'VPN-Verbindungen', 'Ping, Tracert, Nslookup', 'Netzwerkdiagnose', 'Firewall', 'Netzwerkfehler beheben'],
    status: 'ready',
    lessonIds: NETWORK_LESSONS.map((l) => l.id),
  },
  {
    id: 'm3-entra',
    order: 3,
    title: 'Microsoft Entra ID',
    titleTr: 'Microsoft Entra ID',
    summary: 'Entra ID vs. Active Directory, Benutzer und Gruppen, Kennwörter, MFA, Anmeldeprotokolle, Rollen, Unternehmensanwendungen und SSO.',
    topics: ['Benutzer erstellen', 'Kennwörter zurücksetzen', 'Sicherheitsgruppen', 'Rollen und Berechtigungen', 'Enterprise Applications', 'App-Registrierung', 'Single Sign-On', 'MFA', 'Anmeldeprotokolle'],
    status: 'ready',
    lessonIds: ENTRA_LESSONS.map((l) => l.id),
  },
  {
    id: 'm4-m365',
    order: 4,
    title: 'Microsoft 365 Administration',
    titleTr: 'Microsoft 365 yönetimi',
    summary: 'Admin Center, Benutzer und Lizenzen, Exchange Online und Outlook-Troubleshooting, Teams, OneDrive/SharePoint und Intune-Grundlagen.',
    topics: ['Microsoft 365 Admin Center', 'Benutzer- und Lizenzverwaltung', 'Exchange Online', 'Outlook Troubleshooting', 'Teams Administration', 'OneDrive und SharePoint', 'Microsoft Intune Grundlagen'],
    status: 'ready',
    lessonIds: M365_LESSONS.map((l) => l.id),
  },
  {
    id: 'm5-ad',
    order: 5,
    title: 'Active Directory & Windows Server',
    titleTr: 'Active Directory ve Windows Server',
    summary: 'Domain Controller, OUs, Benutzer- und Gruppenverwaltung (AGDLP), Kontosperren, Gruppenrichtlinien, DNS- und DHCP-Server. Den Vergleich AD DS ↔ Entra ID finden Sie in Modul 3.',
    topics: ['Domain Controller', 'Active Directory Domain Services', 'Organisationseinheiten', 'Group Policy', 'DNS-Server', 'DHCP-Server', 'Benutzer- und Gruppenverwaltung', 'Grundlagen von Windows Server'],
    status: 'ready',
    lessonIds: AD_LESSONS.map((l) => l.id),
  },
  {
    id: 'm6-support',
    order: 6,
    title: 'IT-Support im Berufsalltag',
    titleTr: 'Günlük işte IT desteği',
    summary: 'Ticket-Systeme und Priorität, Dokumentation, Fernwartung und Betrugsanrufe, Softwareinstallation, Startprobleme, BitLocker und Hardwarediagnose. Drucker, Outlook, Anmeldung und Netzwerk finden Sie in Modul 1–5.',
    topics: ['Ticket-Systeme', 'Remote Support', 'Druckerprobleme', 'Computer startet nicht', 'Kein Internet', 'Outlook funktioniert nicht', 'Benutzer kann sich nicht anmelden', 'Softwareinstallation', 'Hardwarediagnose', 'Dokumentation von Störungen'],
    status: 'ready',
    lessonIds: SUPPORT_LESSONS.map((l) => l.id),
  },
  {
    id: 'm7-itdeutsch',
    order: 7,
    title: 'Professionelles IT-Deutsch',
    titleTr: 'Profesyonel IT Almancası',
    summary: 'Läuft in jeder Lektion mit: Fachwortschatz, Kundengespräche, Formulierungen für Kunden, Kollegen und Führungskräfte. Eigene Vertiefung geplant.',
    topics: ['Fragen zur Fehleranalyse', 'Vorgehen ankündigen', 'Ergebnis mitteilen', 'Eskalation an Kollegen', 'Status an Führungskräfte', 'Ticket-Dokumentation'],
    status: 'planned',
    lessonIds: [],
  },
];

export function academyCatalog(): AcademyCatalog {
  return {
    version: ACADEMY_VERSION,
    modules: MODULES,
    lessons: [...WINDOWS_LESSONS, ...NETWORK_LESSONS, ...ENTRA_LESSONS, ...M365_LESSONS, ...AD_LESSONS, ...SUPPORT_LESSONS],
    scenarios: SCENARIOS,
    labs: LABS,
  };
}
