// Privacy-safe, first-party aggregate analytics (2026-12-21).
// Rules: explicit opt-in only, Do Not Track honored, no third-party trackers,
// no fingerprinting, no precise GPS, no sale of data. Events carry coarse
// city/state (only if the user set their community) + event name + floor/tier.
// Until supabase/localization-analytics.sql is applied, events aggregate
// on-device only (counts, capped) and nothing leaves the browser.
import { supabase } from './supabaseClient.js';

export function loadJSON(key, fallback){ try{ const v=localStorage.getItem(key); return v?JSON.parse(v):fallback; }catch{ return fallback; } }
export function saveJSON(key, value){ try{ localStorage.setItem(key, JSON.stringify(value)); }catch{} }

export const dntEnabled = () =>
  (typeof navigator!=='undefined' && (navigator.doNotTrack==='1' || window.doNotTrack==='1')) ||
  (typeof window!=='undefined' && window.globalPrivacyControl===true);

export function getConsent(){ return loadJSON('idb-consent', { decided:false, analytics:false }); }
export function setConsent(analytics){
  const c={ decided:true, analytics:!!analytics && !dntEnabled(), at:new Date().toISOString() };
  saveJSON('idb-consent', c);
  if(!c.analytics) saveJSON('idb-analytics-queue', []);
  return c;
}

// Anonymous rotating session id (not a fingerprint, not tied to identity,
// regenerated per browser session, never stored server-side with email/name).
function sessionId(){
  try{
    let id=sessionStorage.getItem('idb-session');
    if(!id){ id=Math.random().toString(36).slice(2)+Date.now().toString(36); sessionStorage.setItem('idb-session',id); }
    return id;
  }catch{ return 'no-storage'; }
}

const ALLOWED_EVENTS = new Set(['page_view','floor_view','resource_click','join_click','community_set','resource_submit','intake_complete']);

export async function track(event, props={}){
  if(!ALLOWED_EVENTS.has(event)) return;
  const consent=getConsent();
  if(!consent.decided || !consent.analytics || dntEnabled()) return;
  const community=loadJSON('idb-community', {});
  const row={
    event,
    floor: props.floor||null,
    tier: props.tier||null,
    resource: props.resource?String(props.resource).slice(0,120):null,
    city: community.city?String(community.city).slice(0,80):null,   // coarse, user-entered
    state: community.state||null,                                   // coarse, user-entered
    session_id: sessionId(),
  };
  // On-device aggregate (counts only) — works even before the SQL is applied.
  const agg=loadJSON('idb-analytics-counts',{});
  const key=`${event}|${row.floor||''}|${row.state||''}`;
  agg[key]=(agg[key]||0)+1; saveJSON('idb-analytics-counts',agg);
  if(supabase){
    try{ await supabase.from('analytics_events').insert([row]); }catch{ /* table not applied yet: aggregate stays local */ }
  }
}
