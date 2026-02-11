import { useState, useEffect, useCallback } from 'react';
import { supabase } from './supabase';

export function useTournamentData() {
  const [teams, setTeams] = useState([]);
  const [matches, setMatches] = useState([]);
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTeams = useCallback(async () => {
    const { data: t } = await supabase.from('teams').select('*').order('created_at');
    const { data: p } = await supabase.from('players').select('*').order('number');
    if (t) setTeams(t.map(tm => ({ ...tm, players: (p || []).filter(pl => pl.team_id === tm.id) })));
  }, []);

  const fetchMatches = useCallback(async () => {
    const { data: m } = await supabase.from('matches').select('*').order('match_date').order('match_time');
    const { data: e } = await supabase.from('match_events').select('*').order('created_at');
    if (m) setMatches(m.map(mt => ({ ...mt, events: (e || []).filter(ev => ev.match_id === mt.id) })));
  }, []);

  const fetchRules = useCallback(async () => {
    const { data } = await supabase.from('rules').select('*').order('sort_order');
    if (data) setRules(data);
  }, []);

  useEffect(() => {
    (async () => { setLoading(true); await Promise.all([fetchTeams(), fetchMatches(), fetchRules()]); setLoading(false); })();
  }, [fetchTeams, fetchMatches, fetchRules]);

  useEffect(() => {
    const ch = supabase.channel('all')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'teams' }, fetchTeams)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'players' }, fetchTeams)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'matches' }, fetchMatches)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'match_events' }, fetchMatches)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rules' }, fetchRules)
      .subscribe();
    return () => supabase.removeChannel(ch);
  }, [fetchTeams, fetchMatches, fetchRules]);

  const addTeam = async (d) => { const { players, ...t } = d; const { data } = await supabase.from('teams').insert({ name: t.name, group: t.group, color: t.color, logo: t.logo }).select().single(); if (data && players?.length) await supabase.from('players').insert(players.map(p => ({ team_id: data.id, name: p.name, number: p.number, position: p.position }))); await fetchTeams(); };
  const updateTeam = async (id, d) => { const { players, ...t } = d; await supabase.from('teams').update({ name: t.name, group: t.group, color: t.color, logo: t.logo }).eq('id', id); await supabase.from('players').delete().eq('team_id', id); if (players?.length) await supabase.from('players').insert(players.map(p => ({ team_id: id, name: p.name, number: p.number, position: p.position }))); await fetchTeams(); };
  const deleteTeam = async (id) => { await supabase.from('teams').delete().eq('id', id); await fetchTeams(); };

  const addMatch = async (m) => { await supabase.from('matches').insert({ home_team: m.homeTeam, away_team: m.awayTeam, match_date: m.date, match_time: m.time, stadium: m.stadium, stage: m.stage, group: m.group, status: m.status, home_score: m.homeScore, away_score: m.awayScore }); await fetchMatches(); };
  const updateMatch = async (id, m) => { await supabase.from('matches').update({ home_team: m.homeTeam, away_team: m.awayTeam, match_date: m.date, match_time: m.time, stadium: m.stadium, stage: m.stage, group: m.group, status: m.status, home_score: m.homeScore, away_score: m.awayScore }).eq('id', id); await fetchMatches(); };
  const deleteMatch = async (id) => { await supabase.from('matches').delete().eq('id', id); await fetchMatches(); };

  const addEvent = async (mid, e) => { await supabase.from('match_events').insert({ match_id: mid, team_id: e.team, event_type: e.type, minute: e.minute, player: e.player, player_in: e.playerIn, player_out: e.playerOut }); await fetchMatches(); };
  const deleteEvent = async (id) => { await supabase.from('match_events').delete().eq('id', id); await fetchMatches(); };

  const addRule = async (content) => { const mx = rules.length ? Math.max(...rules.map(r => r.sort_order)) : 0; await supabase.from('rules').insert({ content, sort_order: mx + 1 }); await fetchRules(); };
  const updateRule = async (id, content) => { await supabase.from('rules').update({ content }).eq('id', id); await fetchRules(); };
  const deleteRule = async (id) => { await supabase.from('rules').delete().eq('id', id); await fetchRules(); };

  const fmtMatches = matches.map(m => ({ id: m.id, homeTeam: m.home_team, awayTeam: m.away_team, date: m.match_date, time: m.match_time, stadium: m.stadium, stage: m.stage, group: m.group, status: m.status, homeScore: m.home_score, awayScore: m.away_score, events: (m.events || []).map(e => ({ id: e.id, type: e.event_type, minute: e.minute, player: e.player, team: e.team_id, playerIn: e.player_in, playerOut: e.player_out })) }));

  return { teams, matches: fmtMatches, rules, loading, addTeam, updateTeam, deleteTeam, addMatch, updateMatch, deleteMatch, addEvent, deleteEvent, addRule, updateRule, deleteRule };
}
