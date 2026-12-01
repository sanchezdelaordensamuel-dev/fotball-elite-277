// Pruebas del modo contra la CPU: sala de un jugador, elección del equipo rival,
// partido con el rival controlado entero por la máquina, nadie más puede entrar y "jugar otra vez".
import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { TestClient, bootServer, sleep } from './helpers';

let srv: Awaited<ReturnType<typeof bootServer>>;
before(async () => {
  srv = await bootServer({ graceMs: 1500 });
});
after(async () => {
  await srv.close();
});

describe('Contra la CPU', () => {
  it('sala de un jugador con la CPU como rival, sin código para terceros', async () => {
    const a = new TestClient(srv.url, 'A');
    const intruso = new TestClient(srv.url, 'C');
    await a.open();
    await intruso.open();
    a.send({ t: 'cpu', name: 'Samuel' });
    const j = await a.waitType('joined');
    assert.equal(j.slot, 0);
    assert.equal(j.room.vsCpu, true);
    assert.equal(j.room.players[1]?.cpu, true);
    assert.equal(j.room.players[1]?.name, 'CPU');
    assert.equal(j.room.players[1]?.ready, true);
    intruso.send({ t: 'join', code: j.code, name: 'Intruso' });
    const e = await intruso.waitType('error');
    assert.equal(e.code, 'full');
    // el jugador elige el equipo rival y su equipación
    a.send({ t: 'lobby', team: 'rma', cpuTeam: 'fcb', cpuKit: 'away' });
    const r = await a.waitFor((m) => m.t === 'room' && m.room.players[1]?.team === 'fcb' && m.room.players[1]?.kit === 'away', 3000, 'rival elegido');
    assert.equal(r.t === 'room' && r.room.players[0]?.team, 'rma');
    a.close();
    intruso.close();
  });

  it('el partido arranca sin segundo jugador y la CPU juega con su equipo entero', async () => {
    const a = new TestClient(srv.url, 'A');
    await a.open();
    a.send({ t: 'cpu', name: 'Samuel' });
    await a.waitType('joined');
    a.send({ t: 'lobby', team: 'rma', cpuTeam: 'mci' });
    a.send({ t: 'settings', difficulty: 'dificil' });
    await sleep(80);
    a.send({ t: 'start' });
    const s = await a.waitType('start');
    assert.equal(s.match.teams[0].id, 'rma');
    assert.equal(s.match.teams[1].id, 'mci');
    assert.equal(s.match.teams[1].human, 'CPU');
    assert.equal(s.match.yourTeam, 0);
    // el partido avanza (reloj en marcha) y nadie controla al equipo de la CPU como humano
    const snap = await a.waitSnap((x) => x.ph === 'play' && x.clk > 30, 20000, 'reloj en marcha');
    assert.ok(snap.clk > 30);
    const m = [...srv.manager.rooms.values()].find((r) => r.vsCpu && r.match)!.match!;
    assert.equal(m.humans[1].present, false);
    assert.equal(m.humans[0].present, true);
    // la CPU mueve a sus jugadores
    const p0 = a.latest().p.slice(11 * 8, 22 * 8);
    await sleep(1500);
    const p1 = a.latest().p.slice(11 * 8, 22 * 8);
    let moved = 0;
    for (let i = 0; i < 11; i++) moved += Math.hypot(p1[i * 8] - p0[i * 8], p1[i * 8 + 1] - p0[i * 8 + 1]);
    assert.ok(moved > 3, `la CPU debe mover a su equipo (${moved.toFixed(1)} m)`);
    a.close();
  });

  it('al terminar, "jugar otra vez" empieza otro partido al momento', async () => {
    const a = new TestClient(srv.url, 'A');
    await a.open();
    a.send({ t: 'cpu', name: 'Samuel' });
    await a.waitType('joined');
    a.send({ t: 'start' });
    await a.waitType('start');
    await a.waitSnap((x) => x.ph === 'play' || x.ph === 'kickoff' || x.ph === 'restart', 15000, 'en juego');
    a.send({ t: 'debug', cmd: 'setClock', clock: 5395, half: 2 });
    const end = await a.waitType('end', 15000);
    assert.equal(end.result.reason, 'time');
    a.clearMsgs();
    a.send({ t: 'rematch' });
    const again = await a.waitType('start', 5000);
    assert.equal(again.match.teams[1].human, 'CPU');
    a.close();
  });
});
